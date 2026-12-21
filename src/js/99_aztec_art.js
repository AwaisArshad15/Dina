// Aztec: chinampa close-up, tribute, the Spanish arriving, and causes.

function chinampaSVG(cap) {
  const ink = "#1d2b3a", w = kid();
  let o = kScene(cap, "#9fd3ec", "#fbe3b8") + kDefs(kGrad(w, [[0, "#7cc2e0"], [1, "#4f9ac0"]])) + kSun(350, 44, 12) + kCloud(90, 44, 1, 0.8) + kHills(86, 6, 0.4, "#8fa6c8") + '<rect y="104" width="400" height="106" fill="url(#' + w + ')"/><path d="M0 120Q30 114 60 120T120 120T180 120T240 120T300 120T360 120T420 120" stroke="#fbfbf4" stroke-width="2" fill="none" class="kshim"/>';
  [[20, 128, 150], [230, 128, 150], [118, 160, 160]].forEach(function (b, i) {
    o += '<path d="M' + b[0] + " " + b[1] + "H" + (b[0] + 126) + 'L' + (b[0] + 116) + " " + (b[1] + 22) + "H" + (b[0] + 10) + 'Z" fill="#6b4a2f" stroke="' + ink + '" stroke-width="2"/><rect x="' + (b[0] + 4) + '" y="' + (b[1] - 8) + '" width="118" height="12" fill="#3f2f22" stroke="' + ink + '" stroke-width="1.6"/>';
    for (let k = 0; k < 6; k++) { const x = b[0] + 14 + k * 20; o += '<path d="M' + x + " " + (b[1] - 6) + 'V' + (b[1] - 26) + '" stroke="#4f9a3a" stroke-width="2.4"/><ellipse cx="' + x + '" cy="' + (b[1] - 20) + '" rx="3.4" ry="7" fill="#e0b030" stroke="' + ink + '" stroke-width="1"/><path d="M' + x + " " + (b[1] - 14) + "Q" + (x - 9) + " " + (b[1] - 18) + " " + (x - 12) + " " + (b[1] - 28) + '" stroke="#4f9a3a" stroke-width="2" fill="none"/>'; }
    o += '<path d="M' + (b[0] - 4) + " " + (b[1] + 2) + 'V' + (b[1] + 22) + 'M' + (b[0] + 130) + " " + (b[1] + 2) + 'V' + (b[1] + 22) + '" stroke="#8a5a2b" stroke-width="3"/>';
  });
  o += '<path d="M150 198Q200 212 250 198L240 186H160Z" fill="#8a5a2b" stroke="' + ink + '" stroke-width="2"/>' + kFigure(200, 190, 0.42, { robe: "#f2ead6", trim: "#c8761f", pose: "hold", skin: "#9a6a42" });
  return o + pill(86, 110, "Raised fields in the lake", 12) + pill(318, 196, "Canal", 12) + kCap(cap);
}

function tributeSVG(cap) {
  const ink = "#1d2b3a", g = kid();
  let o = kScene(cap, "#bfe0f4", "#f6ecc6") + kDefs(kGrad(g, [[0, "#b9c97a"], [1, "#86a85a"]])) + kHills(100, 6, 0.6, "#a8c486") + '<path d="M0 124H400V210H0Z" fill="url(#' + g + ')"/><path d="M0 170Q120 150 230 170T410 160" stroke="#cdb98a" stroke-width="14" fill="none"/>';
  o += '<g transform="translate(300,40)"><path d="M0 84H96V76H4Z" fill="#d7b98a" stroke="' + ink + '" stroke-width="2"/><path d="M12 76H84V62H12ZM22 62H74V48H22ZM32 48H64V34H32Z" fill="#e4d4aa" stroke="' + ink + '" stroke-width="2"/><rect x="40" y="18" width="16" height="16" fill="#c24a4a" stroke="' + ink + '" stroke-width="2"/></g>';
  o += '<g transform="translate(14,100)"><rect x="0" y="22" width="30" height="22" fill="#d49a68" stroke="' + ink + '" stroke-width="1.8"/><path d="M-4 22L15 6L34 22Z" fill="#b5553a" stroke="' + ink + '" stroke-width="1.8"/></g>';
  [[90, 176], [150, 172], [210, 174]].forEach(function (p, i) {
    o += kFigure(p[0], p[1], 0.52, { robe: "#f2ead6", trim: "#2f5fd0", item: "basket", pose: "hold", skin: "#9a6a42" });
  });
  o += '<ellipse cx="258" cy="186" rx="22" ry="9" fill="#e0b030" stroke="' + ink + '" stroke-width="1.8"/><rect x="278" y="166" width="22" height="22" rx="4" fill="#c8761f" stroke="' + ink + '" stroke-width="1.8"/><path d="M284 166Q289 156 294 166" stroke="' + ink + '" stroke-width="2" fill="none"/>';
  o += '<path d="M160 120H280M270 113L282 120L270 127" stroke="' + ink + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
  return o + pill(70, 120, "A conquered town", 12) + pill(340, 134, "Tenochtitlan", 12) + pill(200, 200, "Tribute: regular payments of goods", 12) + kCap(cap);
}

function arrivalSVG(cap) {
  const ink = "#1d2b3a", w = kid();
  let o = kScene(cap, "#bcd7e6", "#f6ecc6") + kDefs(kGrad(w, [[0, "#7cc2e0"], [1, "#4f9ac0"]])) + kHills(92, 6, 0.4, "#8fa6c8") + '<rect y="104" width="400" height="106" fill="url(#' + w + ')"/>';
  o += '<path d="M0 150H400V172H0Z" fill="#d7c08a" stroke="' + ink + '" stroke-width="2"/>';
  o += '<g transform="translate(290,44)"><path d="M0 62H96V54H4Z" fill="#d7b98a" stroke="' + ink + '" stroke-width="2"/><path d="M14 54H82V42H14ZM24 42H72V30H24ZM34 30H62V18H34Z" fill="#e4d4aa" stroke="' + ink + '" stroke-width="2"/><rect x="42" y="4" width="12" height="14" fill="#c24a4a" stroke="' + ink + '" stroke-width="2"/></g>';
  [[40, 164], [86, 168], [132, 164]].forEach(function (p, i) { o += kFigure(p[0], p[1], 0.58, { robe: "#8a8f98", trim: "#c24a4a", hat: "helmet", item: i === 1 ? "shield" : "spear", skin: "#e8c8a0", dir: 1 }); });
  [[220, 166], [262, 170]].forEach(function (p) { o += kFigure(p[0], p[1], 0.58, { robe: "#f2ead6", trim: "#2f5fd0", skin: "#9a6a42", dir: -1 }); });
  return o + pill(96, 118, "The Spanish arrive, 1519", 12) + pill(320, 118, "The capital", 12) + kCap(cap);
}

function causesAzSVG(cap) {
  const ink = "#1d2b3a", cards = [["Weapons", "Spanish weapons and tactics", "#c8761f"], ["Allies", "The Tlaxcala joined the Spanish", "#2f9a82"], ["Resentment", "Hatred for the Aztecs", "#8a4a9e"]];
  let o = svgOpen(cap, "#f4f0e0");
  cards.forEach(function (c, i) {
    const x = 12 + i * 130, words = c[1].split(" "), half = Math.ceil(words.length / 2);
    o += '<rect x="' + x + '" y="46" width="120" height="132" rx="12" fill="#fbfbf4" stroke="' + ink + '" stroke-width="2.4"/><rect x="' + x + '" y="46" width="120" height="40" rx="12" fill="' + c[2] + '" stroke="' + ink + '" stroke-width="2.4"/>' + txt(x + 60, 73, c[0], 18, "middle", ";fill:#fbfbf4") +
      txt(x + 60, 112, words.slice(0, half).join(" "), 12, "middle") + txt(x + 60, 128, words.slice(half).join(" "), 12, "middle");
    if (i === 0) o += '<path d="M44 150L76 150M60 140L60 168" stroke="' + ink + '" stroke-width="3" stroke-linecap="round"/><path d="M52 144L68 144L60 136Z" fill="#8a8f98" stroke="' + ink + '" stroke-width="1.4"/>';
    if (i === 1) o += kFigure(x + 36, 172, 0.34, { robe: "#8a8f98", trim: "#c24a4a", hat: "helmet" }) + kFigure(x + 84, 172, 0.34, { robe: "#f2ead6", trim: "#2f5fd0", dir: -1 }) + '<path d="M' + (x + 52) + " 150H" + (x + 70) + '" stroke="' + ink + '" stroke-width="3"/>';
    if (i === 2) o += '<path d="M' + (x + 36) + " 160Q" + (x + 60) + " 140 " + (x + 84) + ' 160" stroke="' + ink + '" stroke-width="3" fill="none"/><circle cx="' + (x + 44) + '" cy="150" r="2.4" fill="' + ink + '"/><circle cx="' + (x + 76) + '" cy="150" r="2.4" fill="' + ink + '"/>';
  });
  return o + svgTitle(cap);
}
