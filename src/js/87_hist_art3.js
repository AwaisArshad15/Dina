// Scene upgrades for Egypt and the Maya, drawn with the kit in 78_scene_kit.js.

function personSVG(x, y, lean) {
  return '<g transform="rotate(' + (lean || 0) + " " + x + " " + (y + 16) + ')">' + kFigure(x, y + 16, 0.68, { robe: "#f6efe0", trim: "#c8761f", hair: "#1d1d22", skin: "#b0703f" }) + "</g>";
}

function palm(x, y, s) {
  let o = '<g transform="translate(' + x + "," + y + ") scale(" + s + ')"><path d="M0 0Q4 -20 -2 -40" stroke="#6b4a2f" stroke-width="4" fill="none" stroke-linecap="round"/><g transform="translate(-2,-40)" stroke="#3f7a32" stroke-width="3" fill="none" stroke-linecap="round">';
  [-70, -40, -10, 20, 50, 80].forEach(function (a) { o += '<path d="M0 0Q' + (14 * Math.sin(a * 0.0175)) + " " + (-8) + " " + (24 * Math.sin(a * 0.0175)) + ' 6" transform="rotate(' + a + ')"/>'; });
  return o + "</g></g>";
}

function floodSVG(p) {
  const FY = 130, sg = kid(), wg = kid(), bg = kid();
  let crops = "";
  if (p.c > 0) {
    crops += '<g data-grow="0.04" data-bx="0" data-by="' + (FY - p.s) + '" data-delay="2300" data-ms="2200">';
    [100, 116, 132, 148, 252, 268, 284, 300].forEach(function (x) {
      const h = Math.round(30 * p.c);
      crops += '<path d="M' + x + " " + (FY - p.s) + "V" + (FY - p.s - h) + '" stroke="#4f9a3a" stroke-width="3" stroke-linecap="round"/>' +
        '<ellipse cx="' + x + '" cy="' + (FY - p.s - h) + '" rx="' + Math.round(5 * p.c + 1) + '" ry="' + Math.round(8 * p.c + 1) + '" fill="#d8b23a" stroke="#1d2b3a" stroke-width="1.5"/>';
    });
    crops += "</g>";
  }
  const houseAt = function (x, y) {
    return '<g transform="translate(' + x + "," + y + ')"><rect x="-11" y="-14" width="22" height="14" fill="#e3d2ac" stroke="#1d2b3a" stroke-width="1.8"/><rect x="-11" y="-14" width="22" height="4" fill="#cdb98a"/><rect x="-3" y="-8" width="6" height="8" fill="#5a3f28"/><path d="M-12 -14H12" stroke="#1d2b3a" stroke-width="2"/></g>';
  };
  const houses = p.houses ? houseAt(76, 128) + houseAt(356, 126) + houseAt(330, 129) : "";
  const over = p.L < 118 && p.houses
    ? '<g data-grow="0.03" data-bx="0" data-by="210" data-delay="1900" data-ms="2200"><rect x="0" y="' + p.L + '" width="400" height="' + (210 - p.L) + '" fill="url(#' + wg + ')" opacity=".88"/></g>'
    : p.L < FY ? '<g data-grow="0.03" data-bx="0" data-by="' + FY + '" data-delay="1900" data-ms="2200"><rect x="90" y="' + p.L + '" width="220" height="' + (FY - p.L) + '" fill="url(#' + wg + ')" opacity=".88"/></g>' : "";
  const silt = p.s > 0
    ? '<g data-at="dark layer" data-grow="0.05" data-bx="0" data-by="' + FY + '" data-delay="1500" data-ms="1400"><rect x="90" y="' + (FY - p.s) + '" width="70" height="' + p.s + '" fill="#2b211c"/><rect x="240" y="' + (FY - p.s) + '" width="70" height="' + p.s + '" fill="#2b211c"/></g>'
    : "";
  const lab = p.label
    ? '<rect x="94" y="158" width="62" height="19" rx="9" fill="#fbfbf4" opacity="0.94"/><text class="svgt" x="125" y="172" text-anchor="middle" style="font-size:13px">Black silt</text>' +
      '<path d="M125 156V' + (FY - p.s + 6) + '" stroke="#fbfbf4" stroke-width="2.5"/><path d="M119 ' + (FY - p.s + 12) + "L125 " + (FY - p.s + 5) + "L131 " + (FY - p.s + 12) + '" stroke="#fbfbf4" stroke-width="2.5" fill="none"/>'
    : "";
  let ripples = "";
  for (let i = 0; i < 5; i++) ripples += '<path class="kshim" style="animation-delay:' + i * 0.4 + 's" d="M' + (166 + (i % 2) * 26) + " " + (Math.max(p.L, 150) + 8 + i * 9) + 'q8 -3 16 0t16 0" stroke="#fff" stroke-width="1.5" fill="none" opacity="0.6"/>';
  return '<svg viewBox="0 0 400 210" role="img" aria-label="' + esc(p.cap) + '"><defs>' + kGrad(sg, [[0, "#8ec9e8"], [1, "#fbe7c0"]]) + kGrad(wg, [[0, "#6bbbea"], [1, "#3f94c9"]]) + kGrad(bg, [[0, "#e8c88a"], [1, "#cfa564"]]) + "</defs>" +
    '<rect width="400" height="210" rx="8" fill="url(#' + sg + ')"/>' + kSun(364, 74, 14) + kCloud(120, 48, 0.9, 0.7) + kBird(0, 30, 0.9, -6) + kBird(0, 52, 0.7, -15) +
    '<path d="M0 118L96 130V210H0Z" fill="url(#' + bg + ')"/><path d="M400 118L304 130V210H400Z" fill="url(#' + bg + ')"/><path d="M0 118L96 130" stroke="#1d2b3a" stroke-width="1.6"/><path d="M400 118L304 130" stroke="#1d2b3a" stroke-width="1.6"/>' +
    '<path d="M12 124L36 90L60 124Z" fill="#e8c26a" stroke="#1d2b3a" stroke-width="2" stroke-linejoin="round"/><path d="M36 90L60 124H40Z" fill="#c8a24a"/>' +
    '<rect x="90" y="' + FY + '" width="70" height="80" fill="#9c7a52"/><rect x="240" y="' + FY + '" width="70" height="80" fill="#9c7a52"/>' +
    '<rect x="160" y="170" width="80" height="40" fill="#c9b08a"/><g data-grow="' + Math.min(1, 40 / (210 - p.L)).toFixed(3) + '" data-bx="0" data-by="210" data-delay="1100" data-ms="1800"><rect x="160" y="' + p.L + '" width="80" height="' + (210 - p.L) + '" fill="url(#' + wg + ')"/></g>' +
    (p.houses ? palm(84, 130, 0.8) + palm(316, 130, 0.9) : "") + houses + over + silt + crops + lab + ripples +
    '<text class="svgt" x="46" y="190" text-anchor="middle" style="font-size:14px;fill:#6b4e1f">Desert</text><text class="svgt" x="354" y="190" text-anchor="middle" style="font-size:14px;fill:#6b4e1f">Desert</text>' +
    '<rect x="182" y="190" width="36" height="16" rx="8" fill="#fbfbf4" opacity="0.92"/><text class="svgt" x="200" y="202" text-anchor="middle" style="font-size:13px">Nile</text>' + kCap(p.cap);
}

function workersSVG(cap) {
  const g = kid(), pg = kid();
  let o = kScene(cap, "#9fd0ec", "#fbe7c0") + kDefs(kGrad(g, [[0, "#ebd09a"], [1, "#d6b274"]]) + kGrad(pg, [[0, "#f0d28a"], [0.55, "#e2bb62"], [0.56, "#c9a24a"], [1, "#b58f3a"]], true)) + kSun(350, 52, 14) + kCloud(90, 46, 1, 0.8) + kBird(0, 28, 0.9, -3) +
    '<path d="M0 200Q120 168 400 176V210H0Z" fill="url(#' + g + ')"/><path d="M0 170Q100 150 160 160" fill="#e7cf98"/>' +
    '<path d="M170 176L284 40L400 176Z" fill="url(#' + pg + ')" stroke="#1d2b3a" stroke-width="2.2" stroke-linejoin="round"/>';
  for (let i = 1; i < 6; i++) o += '<path d="M' + (170 + i * 8) + " " + (176 - i * 22) + "H" + (400 - i * 14) + '" stroke="#8f7226" stroke-width="1.2" opacity="0.5"/>';
  o += '<path d="M40 178L196 150L204 134L120 174Z" fill="#c9a46b" stroke="#1d2b3a" stroke-width="1.8"/><path d="M60 182L200 152" stroke="#7a5a3a" stroke-width="6" stroke-linecap="round"/>' +
    '<rect x="112" y="136" width="52" height="28" fill="#d9cfb4" stroke="#1d2b3a" stroke-width="2" transform="rotate(-11 138 150)"/><path d="M112 146L88 168M164 140L190 160" stroke="#7a5a3a" stroke-width="2.4"/>';
  [[52, 190, 1, 70], [82, 188, 1, 70], [182, 164, -1, 44], [208, 160, -1, 44]].forEach(function (f, i) { o += kFigure(f[0], f[1], 0.52, { robe: "#f6efe0", trim: "#c8761f", hair: "#1d1d22", skin: "#b0703f", dir: f[2], pose: "hold", walk: f[3], walkMs: 3200 + i * 200, walkDelay: 300 + i * 250 }); });
  return o + kCap(cap);
}

function castilloSVG(state, cap) {
  const low = state !== "noon", lg = kid(), sg = kid();
  let o = kScene(cap, low ? "#f2b36a" : "#8ec9e8", low ? "#fbe3c4" : "#eaf4f8") + kDefs(kGrad(lg, [[0, "#e9e0c8"], [0.5, "#d3c8aa"], [0.5, "#b6ab8c"], [1, "#9d927a"]], true) + kGrad(sg, [[0, "#6aa65c"], [1, "#3f7a46"]])) +
    kSun(low ? 352 : 330, low ? 120 : 52, 14, low ? "#f08a2a" : "#f6c944") + (low ? "" : kCloud(80, 54, 1, 0.8)) + kHills(150, 7, 0.7, "#4d8a5a") + kHills(164, 5, 2.5, "url(#" + sg + ")") + '<path d="M0 176H400V210H0Z" fill="#8fb56a"/><path d="M0 176H400" stroke="#1d2b3a" stroke-width="1.4"/>';
  for (let k = 0; k < 5; k++) {
    const w = 270 - k * 38, y = 176 - (k + 1) * 24;
    o += '<rect x="' + (200 - w / 2) + '" y="' + y + '" width="' + w + '" height="24" fill="url(#' + lg + ')" stroke="#1d2b3a" stroke-width="1.8"/><path d="M' + (200 - w / 2) + " " + (y + 4) + "H" + (200 + w / 2) + '" stroke="#fff" stroke-width="1.4" opacity="0.35"/>';
  }
  o += '<rect x="168" y="32" width="64" height="24" fill="url(#' + lg + ')" stroke="#1d2b3a" stroke-width="1.8"/><rect x="190" y="40" width="20" height="16" fill="#2a211c"/><path d="M168 32H232L224 26H176Z" fill="#c9c1ab" stroke="#1d2b3a" stroke-width="1.6"/>' +
    '<path d="M180 56L220 56L224 176H176Z" fill="#bdb59f" stroke="#1d2b3a" stroke-width="1.8"/>';
  for (let y = 62; y < 176; y += 8) o += '<path d="M' + (180 - (y - 56) * 0.035) + " " + y + "H" + (220 + (y - 56) * 0.035) + '" stroke="#1d2b3a" stroke-width="1" opacity=".38"/>';
  o += '<ellipse cx="172" cy="170" rx="11" ry="7" fill="#4f7a4a" stroke="#1d2b3a" stroke-width="1.6"/><circle cx="168" cy="168" r="1.8" fill="#1d2b3a"/>';
  if (state === "snake") for (let y = 62; y < 168; y += 14) o += '<polygon points="200,' + y + " 222," + (y + 7) + " 200," + (y + 14) + '" fill="#1d2b3a" opacity=".62"/>';
  if (low) o += '<rect width="400" height="176" rx="8" fill="#e8742f" opacity=".1"/>';
  o += kFigure(120, 196, 0.3, { robe: "#f2ead6", trim: "#c8432f" }) + kFigure(284, 198, 0.3, { robe: "#c8761f", trim: "#2f5fd0", dir: -1 });
  return o + kCap(cap);
}

function maizeFieldSVG(cap) {
  const sg = kid();
  let o = kScene(cap, "#8ec9e8", "#eaf4f8") + kDefs(kGrad(sg, [[0, "#a47c52"], [1, "#7a5a3a"]])) + kSun(350, 46, 14) + kCloud(120, 50, 1, 0.8) + kHills(120, 7, 1.0, "#7fae6a") + '<path d="M0 150H400V210H0Z" fill="url(#' + sg + ')"/>';
  for (let r = 0; r < 4; r++) o += '<path d="M0 ' + (160 + r * 14) + "Q200 " + (152 + r * 14) + " 400 " + (160 + r * 14) + '" stroke="#5a3f28" stroke-width="2" fill="none" opacity="0.5"/>';
  [90, 130, 170, 210, 250, 290, 330, 370].forEach(function (x, i) {
    const h = 84 + (i % 3) * 8, y = 160 + (i % 2) * 22;
    o += '<path d="M' + x + " " + y + "V" + (y - h) + '" stroke="#4f9a3a" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M' + x + " " + (y - h * 0.3) + "Q" + (x - 24) + " " + (y - h * 0.55) + " " + (x - 30) + " " + (y - h * 0.3 + 20) + "M" + x + " " + (y - h * 0.55) + "Q" + (x + 22) + " " + (y - h * 0.78) + " " + (x + 28) + " " + (y - h * 0.5 + 12) + "M" + x + " " + (y - h * 0.8) + "Q" + (x - 18) + " " + (y - h * 0.95) + " " + (x - 24) + " " + (y - h * 0.8 + 14) + '" stroke="#3f8a32" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="' + (x + 7) + '" cy="' + (y - h * 0.62) + '" rx="5" ry="13" fill="#e5c24a" stroke="#1d2b3a" stroke-width="1.6"/><path d="M' + (x + 3) + " " + (y - h * 0.62 - 6) + "V" + (y - h * 0.62 + 8) + '" stroke="#b8932a" stroke-width="1" opacity=".7"/>';
  });
  o += kFigure(46, 200, 0.74, { robe: "#f2ead6", trim: "#2f5fd0", skin: "#a56a42", item: "basket", pose: "hold" });
  return o + kCap(cap);
}
