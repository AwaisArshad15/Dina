// Indus Valley: river trade and standard bricks and weights.

function riverTradeSVG(cap) {
  const ink = "#1d2b3a";
  let o = kScene(cap, "#b7dcf0", "#f6e6bd") + kSun(350, 46, 12) + '<rect y="96" width="400" height="114" fill="#d3b778"/><path d="M0 120Q100 100 200 124T400 112V160Q300 176 200 164T0 160Z" fill="#6bb6dc" stroke="' + ink + '" stroke-width="2"/><path d="M20 140Q60 134 100 140T180 140" stroke="#fbfbf4" stroke-width="2" fill="none" class="kshim"/>';
  o += '<path d="M120 130H220L210 150H130Z" fill="#8a5a2b" stroke="' + ink + '" stroke-width="2"/><path d="M170 130V86L210 126Z" fill="#fbfbf4" stroke="' + ink + '" stroke-width="2"/><path d="M170 130V80" stroke="' + ink + '" stroke-width="2"/><rect x="132" y="118" width="14" height="12" fill="#e0b030" stroke="' + ink + '" stroke-width="1.6"/><rect x="150" y="118" width="14" height="12" fill="#c8761f" stroke="' + ink + '" stroke-width="1.6"/>';
  [[20, 190], [64, 196], [330, 190]].forEach(function (p) { o += '<path d="M' + p[0] + " " + p[1] + 'V' + (p[1] - 22) + '" stroke="#4f9a3a" stroke-width="2.4"/><ellipse cx="' + p[0] + '" cy="' + (p[1] - 24) + '" rx="3.4" ry="8" fill="#e0b030" stroke="' + ink + '" stroke-width="1"/>'; });
  o += '<rect x="280" y="170" width="50" height="22" fill="#d98a58" stroke="' + ink + '" stroke-width="2"/><rect x="340" y="176" width="40" height="16" fill="#d98a58" stroke="' + ink + '" stroke-width="2"/>';
  o += kFigure(250, 190, 0.5, { robe: "#f2ead6", trim: "#2f5fd0", item: "basket", pose: "hold", skin: "#b8764a" }) + kFigure(110, 190, 0.5, { robe: "#e8d8b0", trim: "#c8761f", skin: "#b8764a" });
  return o + pill(170, 70, "Goods go by boat", 12) + pill(60, 206, "Flood plain farms", 12) + kCap(cap);
}

function brickWeightSVG(cap) {
  const ink = "#1d2b3a";
  let o = svgOpen(cap, "#f6e6bd");
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) {
    const x = 20 + c * 44 + (r % 2) * 0, y = 50 + r * 30;
    o += '<rect x="' + x + '" y="' + y + '" width="40" height="26" rx="2" fill="#d98a58" stroke="' + ink + '" stroke-width="2"/><path d="M' + x + " " + (y + 26) + "H" + (x + 40) + "V" + (y + 20) + "H" + x + 'Z" fill="#a85f38" opacity=".45"/>';
  }
  [[270, 4], [300, 5], [334, 6]].forEach(function (w, i) { const s = 14 + i * 7, y = 120 - s; o += '<rect x="' + w[0] + '" y="' + y + '" width="' + s + '" height="' + s + '" fill="#9aa0a6" stroke="' + ink + '" stroke-width="2"/><path d="M' + w[0] + " " + y + "l" + 5 + " -5h" + s + "l-5 5Z" + '" fill="#c3c8cc" stroke="' + ink + '" stroke-width="1.4"/>'; });
  o += '<path d="M260 124H370" stroke="' + ink + '" stroke-width="3"/>';
  o += pill(110, 150, "Bricks all the same size", 13) + pill(316, 150, "Weights alike too", 13);
  o += '<path d="M20 170H380" stroke="' + ink + '" stroke-width="2" stroke-dasharray="6 5"/>' + pill(200, 186, "Careful planning made them alike", 13);
  return o + svgTitle(cap);
}
