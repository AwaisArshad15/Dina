// Rich scenes for Sumer, the Indus Valley and Shang China, drawn with the kit in 78_scene_kit.js.

function pill(x, y, text, size) {
  size = size || 12;
  const w = text.length * size * 0.56 + 16;
  return '<rect x="' + (x - w / 2) + '" y="' + (y - size - 1) + '" width="' + w + '" height="' + (size + 8) + '" rx="' + (size / 2 + 4) + '" fill="#fbfbf4" opacity="0.94" stroke="#1d2b3a" stroke-width="1"/>' +
    '<text class="svgt" x="' + x + '" y="' + (y + 2) + '" text-anchor="middle" style="font-size:' + size + 'px">' + esc(text) + "</text>";
}

function river(d, w) {
  return '<path d="' + d + '" fill="none" stroke="#2f7fc0" stroke-width="' + (w + 3) + '" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="#6bbbea" stroke-width="' + w + '" stroke-linecap="round"/><path class="kshim" d="' + d + '" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="6 12" opacity="0.6"/>';
}

function miniZig(x, y, s) {
  return '<g transform="translate(' + x + "," + y + ") scale(" + s + ')"><rect x="-14" y="-6" width="28" height="7" fill="#c8995a" stroke="#1d2b3a" stroke-width="1.2"/><rect x="-9" y="-12" width="18" height="6" fill="#d6aa6a" stroke="#1d2b3a" stroke-width="1.2"/><rect x="-4" y="-18" width="8" height="6" fill="#5b8fb9" stroke="#1d2b3a" stroke-width="1.2"/></g>';
}

function twoRiversSVG(cap) {
  const sg = kid();
  return '<svg viewBox="0 0 400 210" role="img" aria-label="' + esc(cap) + '"><defs>' + kGrad(sg, [[0, "#f3e1ae"], [1, "#e2c98a"]]) + "</defs>" +
    '<rect width="400" height="210" rx="8" fill="url(#' + sg + ')"/>' +
    '<path d="M0 170Q60 150 120 170Q130 190 130 210H0Z" fill="#e8d49c"/>' + [[30, 60], [60, 140], [24, 112], [330, 50], [366, 96]].map(function (d) { return '<g opacity=".5"><path d="M' + d[0] + " " + d[1] + 'q12 -8 24 0" stroke="#b79a58" stroke-width="2" fill="none"/></g>'; }).join("") +
    '<path d="M190 210Q214 168 262 160L400 150V210Z" fill="#7cc2e0"/><path d="M190 210Q214 168 262 160L400 150" stroke="#1d2b3a" stroke-width="1.4" fill="none"/>' +
    '<path d="M104 60Q124 96 150 118Q190 134 224 164L232 170L200 172Q150 150 110 120Q80 96 70 60Z" fill="#8fbf6a" opacity="0.7"/>' +
    river("M90 24Q112 74 150 100T222 162", 6) + river("M214 24Q200 70 236 110T252 164", 6) +
    miniZig(150, 120, 1) + miniZig(212, 148, 1) +
    pill(150, 138, "Uruk", 12) + pill(212, 124, "Ur", 12) + pill(100, 44, "Tigris", 12) + pill(262, 74, "Euphrates", 12) + pill(320, 184, "Persian Gulf", 12) + pill(46, 188, "Desert", 12) +
    '<text class="svgt" x="200" y="205" text-anchor="middle" style="font-size:11px;fill:#5a4a28">A simple sketch, not an exact map</text>' + kCap(cap);
}

function palmTree(x, y, s) {
  let o = '<g transform="translate(' + x + "," + y + ") scale(" + s + ')"><path d="M0 0Q5 -22 -1 -46" stroke="#6b4a2f" stroke-width="4" fill="none" stroke-linecap="round"/><g transform="translate(-1,-46)" stroke="#3f7a32" stroke-width="3" fill="none" stroke-linecap="round">';
  [-75, -45, -15, 15, 45, 75].forEach(function (a) { o += '<path d="M0 0Q' + (16 * Math.sin(a * 0.0175)) + " -9 " + (28 * Math.sin(a * 0.0175)) + ' 8" transform="rotate(' + a + ')"/>'; });
  return o + '</g><circle cx="-4" cy="-42" r="2.4" fill="#8a4a2a"/><circle cx="2" cy="-41" r="2.4" fill="#8a4a2a"/></g>';
}

function canalsSVG(dug, cap) {
  const sg = kid(), fg = kid();
  let o = kScene(cap, "#a9d6ee", "#fbe9c4") + kDefs(kGrad(fg, [[0, dug ? "#7fb35a" : "#d9bf86"], [1, dug ? "#5f9a46" : "#bfa268"]])) + kSun(350, 54, 13) + kCloud(90, 52, 1, 0.8);
  o += kHills(96, 4, 0.5, "#c9b27a") + '<path d="M0 84Q100 70 200 86T400 80V108Q300 120 200 108T0 112Z" fill="#6bbbea" stroke="#1d2b3a" stroke-width="1.6"/>' +
    '<path class="kshim" d="M20 96q20 -4 40 0t40 0M220 94q20 -4 40 0t40 0" stroke="#fff" stroke-width="1.6" fill="none"/>';
  o += '<path d="M0 118H400V210H0Z" fill="url(#' + fg + ')"/>';
  if (dug) {
    [90, 200, 310].forEach(function (x) { o += '<path d="M' + x + " 108V210" + '" stroke="#2f7fc0" stroke-width="12"/><path d="M' + x + " 108V210" + '" stroke="#6bbbea" stroke-width="8"/><path class="kshim" d="M' + x + ' 114V206" stroke="#fff" stroke-width="1.4" stroke-dasharray="5 9"/>'; });
    for (let r = 0; r < 3; r++) for (let c = 0; c < 22; c++) {
      const x = 14 + c * 17 + (r % 2) * 8, y = 144 + r * 20;
      if (Math.abs(x - 90) < 10 || Math.abs(x - 200) < 10 || Math.abs(x - 310) < 10) continue;
      o += '<path d="M' + x + " " + y + "V" + (y - 14) + '" stroke="#d8b23a" stroke-width="2"/><ellipse cx="' + x + '" cy="' + (y - 17) + '" rx="2.2" ry="5" fill="#e5c24a" stroke="#8a6d1a" stroke-width="0.8"/>';
    }
    o += palmTree(30, 140, 0.7) + palmTree(370, 142, 0.8) + kFigure(142, 190, 0.42, { robe: "#f2ead6", trim: "#2f5fd0", item: "basket", pose: "hold" });
  } else {
    for (let k = 0; k < 16; k++) o += '<path d="M' + (10 + k * 25) + " " + (130 + (k % 4) * 18) + "l8 5l-5 7l9 6" + '" stroke="#8a6a3a" stroke-width="1.3" fill="none" opacity="0.7"/>';
    o += '<path d="M60 170q8 -6 16 0M300 150q10 -6 18 0" stroke="#8a6a3a" stroke-width="2" fill="none"/>' + kFigure(200, 196, 0.42, { robe: "#e8dcc0", trim: "#8a6a3a", pose: "down" });
  }
  o += pill(200, 204, dug ? "Canals carry water to the fields" : "Dry fields beside the river", 12);
  return o + kCap(cap);
}

function tabletSVG(stage, cap) {
  const tg = kid(), bg = kid();
  let o = kScene(cap, "#f6e8c8", "#ead7ab") + kDefs(kGrad(tg, [[0, "#d98a58"], [0.5, "#c9774a"], [1, "#a85f38"]]) + kGrad(bg, [[0, "#6bbbea"], [1, "#3f94c9"]])) +
    '<ellipse cx="200" cy="180" rx="140" ry="12" fill="#000" opacity=".14"/>' +
    '<path d="M96 56Q96 40 112 40H288Q304 40 304 56V158Q304 174 288 174H112Q96 174 96 158Z" fill="url(#' + tg + ')" stroke="#1d2b3a" stroke-width="2.4"/>' +
    '<path d="M104 52Q104 46 112 46H288" stroke="#f0b98a" stroke-width="3" fill="none" opacity="0.7"/><path d="M104 160Q104 168 112 168H290" stroke="#7a3f22" stroke-width="3" fill="none" opacity="0.4"/>';
  if (stage === "pictures") {
    o += '<g transform="translate(150,92)"><circle r="15" fill="#f0b429" stroke="#1d2b3a" stroke-width="2"/><path d="M0 -22V-30M0 22V30M-22 0H-30M22 0H30M-16 -16L-22 -22M16 -16L22 -22M-16 16L-22 22M16 16L22 22" stroke="#1d2b3a" stroke-width="2.6" stroke-linecap="round"/></g>' +
      '<path d="M200 78q12 -18 24 0q12 18 24 0q12 -18 24 0" fill="none" stroke="#1d2b3a" stroke-width="3.4" stroke-linecap="round"/>' +
      '<g transform="translate(160,142)" stroke="#1d2b3a" stroke-width="3" fill="none" stroke-linecap="round"><path d="M0 14V-14"/><path d="M0 -6l-8 -6M0 -6l8 -6M0 2l-8 -6M0 2l8 -6M0 10l-8 -6M0 10l8 -6"/></g>' +
      '<g transform="translate(240,142)" stroke="#1d2b3a" stroke-width="3" fill="none" stroke-linecap="round"><path d="M-14 -4Q-8 -16 4 -8Q10 -14 16 -8M-14 -4Q-18 6 -10 10H10Q18 6 14 -2"/></g>';
  } else {
    for (let r = 0; r < 5; r++) for (let c = 0; c < 8; c++) {
      const x = 118 + c * 22, y = 66 + r * 21, t = (r * 3 + c) % 3;
      o += '<g transform="translate(' + x + "," + y + ')" fill="#4a2410" opacity="0.88">' + (t === 0 ? '<path d="M0 0L12 3L0 6Z"/><path d="M3 -5L5 10" stroke="#4a2410" stroke-width="2.2" fill="none"/>' : t === 1 ? '<path d="M0 -2L10 2L0 6Z"/><path d="M-2 8L14 8" stroke="#4a2410" stroke-width="2.2"/>' : '<path d="M2 -6L6 10" stroke="#4a2410" stroke-width="2.6"/><path d="M-2 2L14 0L-2 5Z"/>') + "</g>" +
        '<g transform="translate(' + (x + 1) + "," + (y + 1) + ')" fill="#f0b98a" opacity="0.28"><path d="M0 0L12 3L0 6Z"/></g>';
    }
  }
  o += '<g transform="translate(300,60) rotate(32)"><rect x="-4" y="-6" width="9" height="130" rx="4" fill="#9bb05a" stroke="#1d2b3a" stroke-width="1.8"/><path d="M-4 124L0.5 140L5 124Z" fill="#7a8a3f" stroke="#1d2b3a" stroke-width="1.4"/><path d="M-1 0V120" stroke="#c9d88a" stroke-width="1.6" opacity=".7"/></g>';
  return o + kCap(cap);
}

function zigguratSVG(cap, hi) {
  const lit = kid(), dk = kid(), brick = hi === "brick";
  const c1 = brick ? "#d98a58" : "#d6aa6a", c2 = brick ? "#a85f38" : "#a67840";
  let o = kScene(cap, "#f4a95f", "#fbe3b8") + kDefs(kGrad(lit, [[0, c1], [1, c2]]) + kGrad(dk, [[0, c2], [1, "#6b3f22"]])) + kSun(330, 82, 15, "#f08a2a") + kCloud(80, 52, 1, 0.55) + kHills(150, 4, 1.2, "#cfa968") +
    '<path d="M0 168H400V210H0Z" fill="#d9bd84"/><path d="M0 188Q120 176 400 190V210H0Z" fill="#c9ab70"/>';
  const tiers = [[70, 330, 150, 44], [96, 304, 120, 42], [124, 276, 92, 40]];
  tiers.forEach(function (t, i) {
    const x1 = t[0], x2 = t[1], y = t[2], h = t[3], sk = 16;
    o += '<path d="M' + x1 + " " + y + "L" + (x1 + sk) + " " + (y - h) + "H" + (x2 - sk) + "L" + x2 + " " + y + 'Z" fill="url(#' + lit + ')" stroke="#1d2b3a" stroke-width="1.8" stroke-linejoin="round"/>' +
      '<path d="M' + (x2 - 70) + " " + y + "L" + (x2 - 70 + 12) + " " + (y - h) + "H" + (x2 - sk) + "L" + x2 + " " + y + 'Z" fill="url(#' + dk + ')" opacity="0.55"/>';
    for (let k = 1; k < 4; k++) o += '<path d="M' + (x1 + sk * k / 4 * 0 + 2) + " " + (y - k * h / 4) + "H" + (x2 - 2) + '" stroke="#1d2b3a" stroke-width="0.8" opacity="0.18"/>';
  });
  o += '<path d="M178 150L186 76H214L222 150Z" fill="#b8905a" stroke="#1d2b3a" stroke-width="1.6"/><path d="M186 76L196 76L192 150H178ZM214 76L204 76L208 150H222Z" fill="#8f6a3c" opacity="0.5"/>';
  for (let k = 0; k < 9; k++) o += '<path d="M' + (180 + k * 0.8) + " " + (146 - k * 8) + "H" + (220 - k * 0.8) + '" stroke="#1d2b3a" stroke-width="0.9" opacity="0.35"/>';
  const gold = hi === "temple";
  o += '<rect x="172" y="46" width="56" height="30" fill="' + (gold ? "#f0b429" : "#6ea5cf") + '" stroke="#1d2b3a" stroke-width="1.8"/><path d="M164 46L200 28L236 46Z" fill="' + (gold ? "#d99a1a" : "#4f7fa6") + '" stroke="#1d2b3a" stroke-width="1.8"/><rect x="193" y="56" width="14" height="20" fill="#2a3b4f"/>';
  o += kFigure(120, 196, 0.34, { robe: "#f2ead6", trim: "#2f5fd0" }) + kFigure(284, 198, 0.34, { robe: "#c8761f", trim: "#f2ead6", dir: -1, item: "jar" }) + palmTree(48, 176, 0.9) + palmTree(362, 178, 0.8);
  if (brick) o += pill(110, 128, "Baked brick", 11) + pill(300, 98, "Mud brick", 11);
  return o + kCap(cap);
}

function indusMapSVG(cap) {
  const sg = kid();
  let o = '<svg viewBox="0 0 400 210" role="img" aria-label="' + esc(cap) + '"><defs>' + kGrad(sg, [[0, "#f3e7bd"], [1, "#e6d49a"]]) + "</defs><rect width=\"400\" height=\"210\" rx=\"8\" fill=\"url(#" + sg + ')"/>' +
    '<path d="M0 0H400V40L340 30L300 46L250 28L200 44L150 26L100 42L50 28L0 40Z" fill="#aab4c0" stroke="#1d2b3a" stroke-width="1.6" stroke-linejoin="round"/><path d="M340 30L330 38L346 36ZM250 28L240 38L258 36ZM150 26L140 36L158 36ZM50 28L42 36L58 36Z" fill="#fff"/>' +
    '<path d="M0 188Q120 176 200 196Q300 184 400 194V210H0Z" fill="#7cc2e0"/>' +
    '<path d="M180 70Q260 62 300 100T280 160T230 192V196H190L196 160Q180 110 180 70Z" fill="#8fbf6a" opacity="0.6"/>' +
    '<g opacity=".4" stroke="#b79a58" stroke-width="2" fill="none"><path d="M30 100q10 -6 20 0M60 128q10 -6 20 0M24 156q10 -6 20 0M110 112q10 -6 20 0"/></g>' +
    river("M240 40Q200 70 232 100T196 150T214 196", 8) +
    '<g><rect x="244" y="74" width="12" height="10" fill="#c8895a" stroke="#1d2b3a" stroke-width="1.2"/><rect x="258" y="78" width="9" height="8" fill="#b97a4a" stroke="#1d2b3a" stroke-width="1.2"/></g>' +
    '<g><rect x="190" y="144" width="12" height="10" fill="#c8895a" stroke="#1d2b3a" stroke-width="1.2"/><rect x="204" y="148" width="9" height="8" fill="#b97a4a" stroke="#1d2b3a" stroke-width="1.2"/></g>' +
    pill(296, 70, "Harappa", 12) + pill(266, 138, "Mohenjo-daro", 12) + pill(246, 112, "Indus River", 12) + pill(54, 78, "Desert", 12) + pill(330, 192, "Arabian Sea", 12) + pill(200, 22, "Mountains", 12) +
    '<text class="svgt" x="150" y="188" text-anchor="middle" style="font-size:11px;fill:#5a4a28">A simple sketch, not an exact map</text>';
  return o + kCap(cap);
}

function house(x, y, w, h, roof) {
  return '<g><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#d49a68" stroke="#1d2b3a" stroke-width="1.4"/><rect x="' + (x + w) + '" y="' + (y - 5) + '" width="6" height="' + h + '" fill="#a8683c" stroke="#1d2b3a" stroke-width="1.2"/><path d="M' + x + " " + y + "L" + (x + 6) + " " + (y - 5) + "H" + (x + w + 6) + "L" + (x + w) + " " + y + 'Z" fill="' + (roof || "#ecc496") + '" stroke="#1d2b3a" stroke-width="1.2"/><rect x="' + (x + w / 2 - 3) + '" y="' + (y + h - 8) + '" width="6" height="8" fill="#5a3a22"/></g>';
}

function indusCitySVG(mode, cap) {
  const gg = kid();
  let o = kScene(cap, "#b7dcf0", "#f6e6bd") + kDefs(kGrad(gg, [[0, "#e6cf98"], [1, "#d3b778"]])) + kSun(350, 46, 12) + '<path d="M0 74H400V210H0Z" fill="url(#' + gg + ')"/>';
  if (mode === "tangled") {
    o += '<path d="M10 150Q80 120 140 150T250 130T390 160M80 90Q100 130 90 190M250 80Q230 120 270 190" stroke="#c4a566" stroke-width="12" fill="none" stroke-linecap="round"/>';
    [[26, 90, 36, 24], [110, 84, 26, 30], [160, 100, 40, 22], [30, 170, 28, 26], [130, 176, 40, 20], [190, 150, 24, 28], [280, 90, 40, 26], [300, 160, 30, 24], [350, 110, 26, 30], [330, 190, 40, 16]].forEach(function (h) { o += house(h[0], h[1], h[2], h[3], "#e4b88a"); });
    o += pill(200, 62, "Streets wind around, no plan", 12);
  } else {
    for (let r = 0; r < 3; r++) o += '<rect x="0" y="' + (112 + r * 38) + '" width="400" height="12" fill="#c4a566"/>';
    for (let c = 0; c < 5; c++) o += '<rect x="' + (46 + c * 76) + '" y="74" width="12" height="136" fill="#c4a566"/>';
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) o += house(8 + c * 66, 80 + r * 38 - (r === 0 ? 0 : 0), 36, 20 + 0, "#ecc496").replace(/y="(\d+)"/, 'y="$1"');
    if (mode === "drains") {
      for (let r = 0; r < 3; r++) o += '<path d="M0 ' + (118 + r * 38) + 'H400" stroke="#1d2b3a" stroke-width="7" opacity=".5"/><path d="M0 ' + (118 + r * 38) + 'H400" stroke="#4aa3dc" stroke-width="4"/><path class="kshim" d="M0 ' + (118 + r * 38) + 'H400" stroke="#fff" stroke-width="1.2" stroke-dasharray="5 9"/>';
      o += '<circle cx="330" cy="62" r="40" fill="#fbfbf4" stroke="#1d2b3a" stroke-width="2.4"/><clipPath id="drc"><circle cx="330" cy="62" r="38"/></clipPath><g clip-path="url(#drc)"><rect x="286" y="20" width="88" height="30" fill="#e6cf98"/><rect x="286" y="50" width="88" height="54" fill="#a8683c"/><rect x="312" y="44" width="36" height="22" fill="#4aa3dc" stroke="#1d2b3a" stroke-width="2"/><path d="M308 44V68H352V44" fill="none" stroke="#c8895a" stroke-width="5"/><path d="M286 50H312M348 50H374" stroke="#1d2b3a" stroke-width="2"/></g><text class="svgt" x="330" y="116" text-anchor="middle" style="font-size:11px;fill:#1d2b3a">Brick-lined drain</text>';
    } else o += pill(200, 62, "Streets cross at right angles", 12);
  }
  o += kFigure(222, 206, 0.26, { robe: "#f2ead6", trim: "#2f5fd0" });
  return o + kCap(cap);
}

function citadelSVG(hi) {
  const cap = "Mohenjo-daro had a high citadel and a lower town";
  const dim = function (k) { return hi && hi !== k ? ' opacity=".4"' : ""; }, sg = kid();
  let o = kScene(cap, "#b7dcf0", "#f6e6bd") + kDefs(kGrad(sg, [[0, "#d9bd84"], [1, "#c9ab70"]])) + kSun(360, 40, 11) + '<path d="M0 124H400V210H0Z" fill="url(#' + sg + ')"/>';
  o += "<g" + dim("citadel") + '><path d="M30 124L50 52H350L370 124Z" fill="#c8895a" stroke="#1d2b3a" stroke-width="2"/><path d="M50 52H350L346 60H54Z" fill="#e4b88a"/>' +
    '<rect x="68" y="66" width="120" height="40" fill="#4aa3dc" stroke="#1d2b3a" stroke-width="2"/><path d="M74 72H182" stroke="#fff" stroke-width="2" opacity=".6" class="kshim"/><rect x="68" y="106" width="120" height="6" fill="#a8683c" stroke="#1d2b3a" stroke-width="1.4"/>' +
    '<rect x="214" y="62" width="118" height="46" fill="#e8c26a" stroke="#1d2b3a" stroke-width="2"/><path d="M214 62L224 52H342L332 62Z" fill="#f2d98a" stroke="#1d2b3a" stroke-width="1.4"/><path d="M232 66V108M252 66V108M272 66V108M292 66V108M312 66V108" stroke="#a8863a" stroke-width="2"/>' +
    pill(128, 124, "Great Bath", 12) + pill(274, 124, "Granary", 12) + pill(200, 40, "Citadel, on a high mound", 13) + "</g>";
  o += "<g" + dim("lower") + ">";
  for (let r = 0; r < 2; r++) for (let c = 0; c < 8; c++) o += house(12 + c * 48, 142 + r * 30, 34, 18, "#ecc496");
  o += pill(200, 204, "Lower town, where families lived", 13) + "</g>";
  return o + "</svg>";
}

function sealSVG(cap) {
  const sg = kid(), cg = kid();
  return kScene(cap, "#f6e8c8", "#e9d6a8") + kDefs(kGrad(sg, [[0, "#e6e0cc"], [1, "#bdb5a0"]]) + kGrad(cg, [[0, "#d98a58"], [1, "#b56a40"]])) +
    '<ellipse cx="150" cy="176" rx="76" ry="9" fill="#000" opacity=".14"/><rect x="82" y="62" width="136" height="108" rx="12" fill="url(#' + sg + ')" stroke="#1d2b3a" stroke-width="2.4"/><rect x="82" y="62" width="136" height="14" rx="7" fill="#fff" opacity=".35"/>' +
    '<rect x="132" y="42" width="36" height="26" rx="6" fill="#bdb5a0" stroke="#1d2b3a" stroke-width="2"/><circle cx="150" cy="54" r="5" fill="#1d2b3a" opacity=".5"/>' +
    '<g transform="translate(150,126)" fill="none" stroke="#1d2b3a" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M-40 24V6Q-40 -14 -22 -16Q-14 -34 4 -26L22 -26Q38 -22 38 -4V24M-26 24V12M-6 24V10M20 24V10M30 24V10M-14 -22L-20 -38M-4 -22L4 -40"/></g>' +
    '<path d="M96 80h14M118 80h8M134 80v10M148 80h18M176 80h10M196 80v10M208 80h6" stroke="#1d2b3a" stroke-width="3.4" stroke-linecap="round"/>' +
    '<path d="M240 118L282 104L318 118V160Q318 170 308 170H250Q240 170 240 160Z" fill="url(#' + cg + ')" stroke="#1d2b3a" stroke-width="2.2"/><path d="M250 130h10M268 130h6M282 130v8M292 130h12" stroke="#5a2f18" stroke-width="2.6" stroke-linecap="round"/><path d="M256 154q6 -14 14 -10q8 -10 20 0q8 4 6 12" fill="none" stroke="#5a2f18" stroke-width="2.6" stroke-linecap="round"/>' +
    pill(280, 188, "Pressed in clay", 11) + pill(150, 194, "A stamp seal", 12) + pill(300, 90, "Signs nobody can read yet", 11) +
    kCap(cap);
}

function yellowRiverSVG(cap) {
  const sg = kid();
  return '<svg viewBox="0 0 400 210" role="img" aria-label="' + esc(cap) + '"><defs>' + kGrad(sg, [[0, "#f3e7bd"], [1, "#e8d39a"]]) + '</defs><rect width="400" height="210" rx="8" fill="url(#' + sg + ')"/>' +
    '<path d="M0 30L40 20L90 36L140 18L180 34L120 52L50 56L0 50Z" fill="#c9b27a" stroke="#1d2b3a" stroke-width="1.4" opacity=".9"/>' +
    '<path d="M170 100Q210 90 270 110T380 130V196H190Z" fill="#8fbf6a" opacity="0.6"/><path d="M360 160L400 150V210H350Z" fill="#7cc2e0"/>' +
    '<path d="M0 74Q70 40 140 82T250 110T360 100T400 150" fill="none" stroke="#a87a1a" stroke-width="14" stroke-linecap="round"/><path d="M0 74Q70 40 140 82T250 110T360 100T400 150" fill="none" stroke="#e8b84a" stroke-width="10" stroke-linecap="round"/><path class="kshim" d="M0 74Q70 40 140 82T250 110T360 100T400 150" fill="none" stroke="#fff3c0" stroke-width="1.6" stroke-dasharray="6 12"/>' +
    '<g transform="translate(262,138)"><rect x="-10" y="-8" width="20" height="14" fill="#c8895a" stroke="#1d2b3a" stroke-width="1.3"/><path d="M-13 -8L0 -18L13 -8Z" fill="#8a4a2a" stroke="#1d2b3a" stroke-width="1.3"/><rect x="14" y="-4" width="14" height="10" fill="#b97a4a" stroke="#1d2b3a" stroke-width="1.3"/><path d="M12 -4L21 -11L30 -4Z" fill="#8a4a2a" stroke="#1d2b3a" stroke-width="1.3"/></g>' +
    pill(262, 166, "Anyang", 12) + pill(70, 112, "Yellow River", 12) + pill(40, 62, "Hills", 11) + pill(352, 186, "Sea", 11) +
    '<text class="svgt" x="130" y="196" text-anchor="middle" style="font-size:11px;fill:#5a4a28">A simple sketch, not an exact map</text>' + kCap(cap);
}

function oracleBoneSVG(stage, cap) {
  const sg = kid(), bg = kid();
  let o = kScene(cap, "#f6ecd0", "#e8d6a8") + kDefs(kGrad(bg, [[0, "#e8d9a0"], [0.6, "#c9b068"], [1, "#a38d48"]])) +
    '<ellipse cx="200" cy="180" rx="110" ry="10" fill="#000" opacity=".16"/><path d="M200 42C268 42 306 78 304 120C302 158 256 180 200 180C144 180 98 158 96 120C94 78 132 42 200 42Z" fill="url(#' + bg + ')" stroke="#1d2b3a" stroke-width="2.6"/>' +
    '<path d="M200 46V176M104 108H296M122 76L200 108L278 76M122 146L200 108L278 146" stroke="#6b5a24" stroke-width="2" fill="none" opacity=".55"/><path d="M130 66Q200 48 270 66" stroke="#fff" stroke-width="3" fill="none" opacity=".4"/>';
  const crack = '<path d="M200 72L214 96L196 118L212 146" fill="none" stroke="#1d2b3a" stroke-width="3.2" stroke-linecap="round"/><path d="M214 96L240 90M196 118L168 126" fill="none" stroke="#1d2b3a" stroke-width="2.6" stroke-linecap="round"/>';
  if (stage === "cracks") o += crack;
  if (stage === "writing") {
    o += crack;
    [[124, 70], [124, 100], [124, 130], [256, 70], [256, 100], [256, 130], [156, 148], [226, 150]].forEach(function (p, i) {
      o += '<g transform="translate(' + p[0] + "," + p[1] + ')" stroke="#3a2a10" stroke-width="2.8" fill="none" stroke-linecap="round">' + (i % 3 === 0 ? '<path d="M0 0h16M8 -9v20M0 12h16"/>' : i % 3 === 1 ? '<path d="M0 -6h16M8 -6v18M2 6l6 6l6 -6"/>' : '<path d="M2 -8v20M14 -8v20M2 2h12"/>') + "</g>";
    });
  }
  return o + kCap(cap);
}

function bronzeSVG(cap) {
  const bg = kid(), bk = kid();
  let o = kScene(cap, "#f6ecd0", "#e8d6a8") + kDefs(kGrad(bg, [[0, "#6f6224"], [0.35, "#d4bb54"], [0.6, "#b49a36"], [1, "#6a5c20"]], true) + kGrad(bk, [[0, "#f3ecd4"], [1, "#d8c9a0"]])) +
    '<ellipse cx="200" cy="186" rx="100" ry="9" fill="#000" opacity=".2"/><path d="M142 150L130 184H158L162 156ZM258 150L270 184H242L238 156ZM200 156V186" fill="#7e6d28" stroke="#1d2b3a" stroke-width="2.2" stroke-linejoin="round"/><path d="M186 156H214L216 186H184Z" fill="#8a782c" stroke="#1d2b3a" stroke-width="2"/>' +
    '<path d="M110 74H290L280 122Q274 158 200 164Q126 158 120 122Z" fill="url(#' + bg + ')" stroke="#1d2b3a" stroke-width="2.6" stroke-linejoin="round"/>' +
    '<path d="M100 72H300" stroke="#1d2b3a" stroke-width="7" stroke-linecap="round"/><path d="M100 72H300" stroke="#e6cf6a" stroke-width="3.4" stroke-linecap="round"/><path d="M128 52V76M272 52V76" stroke="#1d2b3a" stroke-width="10" stroke-linecap="round"/><path d="M128 52V76M272 52V76" stroke="#c9b24a" stroke-width="5" stroke-linecap="round"/>' +
    '<g stroke="#1d2b3a" stroke-width="2.4" fill="none" opacity=".75">';
  for (let k = 0; k < 6; k++) o += '<path d="M' + (136 + k * 26) + ' 100q9 -12 18 0q-9 12 -18 0M' + (136 + k * 26) + ' 128q9 -9 18 0"/>';
  o += '</g><path d="M122 84Q130 130 166 154" stroke="#fff3b0" stroke-width="3" fill="none" opacity=".55" stroke-linecap="round"/>' +
    pill(86, 120, "Bronze vessel", 11) + '<g class="kglow"><path d="M300 64l4 -10l4 10l10 4l-10 4l-4 10l-4 -10l-10 -4Z" fill="#fff6c8"/></g>';
  return o + kCap(cap);
}

function personRowSVG(cap, labels) {
  const gg = kid();
  const L = {
    King: { robe: "#c8432f", trim: "#f0b429", hair: "#1d1d22", hat: "cap" },
    Officials: { robe: "#2f5fd0", trim: "#f2ead6", hat: "cap" },
    Soldiers: { robe: "#8a6a3a", trim: "#c8432f", item: "spear", hat: "helmet" },
    Farmers: { robe: "#9a8a60", trim: "#6b4a2f", item: "basket", pose: "hold" }
  };
  let o = kScene(cap, "#a9d6ee", "#f6e6bd") + kDefs(kGrad(gg, [[0, "#c9b27a"], [1, "#a8935a"]])) + kSun(350, 52, 12) + kCloud(70, 50, 1, 0.8) + kHills(132, 5, 0.9, "#a9c88a") + '<path d="M0 160H400V210H0Z" fill="url(#' + gg + ')"/>';
  labels.forEach(function (l, i) {
    const x = 70 + i * 130, opt = Object.assign({}, L[l] || { robe: "#f2ead6", trim: "#2f5fd0" }), sc = l === "King" ? 1.0 : 0.88;
    if (l === "King") o += '<rect x="' + (x - 34) + '" y="150" width="68" height="14" fill="#8a4a2a" stroke="#1d2b3a" stroke-width="1.6"/><path d="M' + (x - 34) + ' 150h68" stroke="#e0a04a" stroke-width="3"/>';
    o += kFigure(x, l === "King" ? 150 : 170, sc, opt) + pill(x, 196, l, 13);
  });
  return o + kCap(cap);
}
