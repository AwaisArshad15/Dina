// Deep time: three stages of fossil forming.

function fossilStageSVG(stage, cap) {
  const ink = "#1d2b3a", sea = kid();
  const bone = '<path d="M-26 0H26" stroke="#f2ead6" stroke-width="7" stroke-linecap="round"/><circle cx="-28" cy="-4" r="5" fill="#f2ead6"/><circle cx="-28" cy="4" r="5" fill="#f2ead6"/><circle cx="28" cy="-4" r="5" fill="#f2ead6"/><circle cx="28" cy="4" r="5" fill="#f2ead6"/><path d="M-14 -4Q-14 -16 -6 -16M14 -4Q14 -16 6 -16" stroke="#f2ead6" stroke-width="4" fill="none"/>';
  let o = kScene(cap, "#a9d6ee", "#e8d8b0") + kDefs(kGrad(sea, [[0, "#6bb6dc"], [1, "#2f6a9a"]]));
  if (stage === 0) {
    o += '<rect y="40" width="400" height="90" fill="url(#' + sea + ')"/><rect y="130" width="400" height="80" fill="#d9bd84"/><path d="M0 130H400" stroke="' + ink + '" stroke-width="2"/>';
    o += '<g transform="translate(150,152)">' + bone + '</g><g transform="translate(270,170)"><path d="M0 0Q18 -14 34 0Q18 14 0 0Z" fill="#c9a06a" stroke="' + ink + '" stroke-width="2"/></g>';
    o += pill(150, 190, "Soft parts decay", 12) + pill(300, 190, "Hard parts last", 12);
  } else if (stage === 1) {
    o += '<rect y="40" width="400" height="30" fill="url(#' + sea + ')"/>' + ["#d9bd84", "#c9a06a", "#b8895a", "#9a7048"].map(function (c, i) { return '<path d="M0 ' + (70 + i * 34) + 'Q100 ' + (62 + i * 34) + ' 200 ' + (70 + i * 34) + 'T400 ' + (70 + i * 34) + 'V' + (104 + i * 34) + 'H0Z" fill="' + c + '" stroke="' + ink + '" stroke-width="1.6"/>'; }).join("");
    o += '<g transform="translate(200,182)">' + bone + '</g><path d="M300 96V150M310 96V150M290 96V150" stroke="#fbfbf4" stroke-width="3" stroke-linecap="round"/><path d="M60 80V104M50 80V104" stroke="#fbfbf4" stroke-width="3" stroke-linecap="round"/>' + pill(200, 60, "Layers press down", 12) + pill(110, 190, "Buried bone", 12);
  } else {
    o += '<path d="M0 160V70L110 52L150 90L200 110L260 140V210H0Z" fill="#c9a06a" stroke="' + ink + '" stroke-width="2"/>' + [0, 1, 2].map(function (i) { return '<path d="M0 ' + (90 + i * 26) + "L" + (210 + i * 6) + " " + (120 + i * 22) + '" stroke="#8a6a3a" stroke-width="2"/>'; }).join("");
    o += '<g transform="translate(120,128) rotate(-8) scale(.8)">' + bone + '</g><path d="M260 140H400V210H260Z" fill="#e8d8b0"/><path d="M300 130Q340 118 400 130" stroke="#6bb6dc" stroke-width="12" fill="none"/>';
    o += kFigure(310, 170, 0.6, { robe: "#d9c9a0", trim: "#8a5a2b", pose: "hold", dir: -1, skin: "#e0b890" });
    o += pill(110, 64, "Rock wears away", 12) + pill(120, 190, "A fossil is found", 12);
  }
  return o + kCap(cap);
}
