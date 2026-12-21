// Pictures for Early humans, Rome and the Incas. All code-drawn, built with the kit in 78_scene_kit.js.

function kRidge(y, amp, seed, x) { return y + amp * Math.sin(x * 0.021 + seed) + amp * 0.55 * Math.sin(x * 0.053 + seed * 2.1); }

function horseShape(x, y, s, col, flip) {
  return '<g transform="translate(' + (flip < 0 ? x + 96 * s : x) + "," + y + ") scale(" + s * (flip || 1) + "," + s + ')" opacity="0.94">' +
    '<path d="M6 30C4 24 10 18 22 18L52 19C58 19 62 14 66 8L70 2C72 0 76 0 78 3L90 12C93 14 93 18 90 19L82 20C78 22 76 26 76 32L74 58L69 58L67 38C62 40 54 40 48 38L44 58L39 58L40 38C32 40 24 40 18 37L14 58L9 58L11 38C8 36 6 33 6 30Z" fill="' + col + '"/>' +
    '<path d="M6 28C-2 30 -4 40 -2 50C2 42 4 36 8 34Z" fill="' + col + '"/>' +
    '<path d="M64 8L70 4M60 12L67 8M56 16L63 12" stroke="#1d1d22" stroke-width="2.2" stroke-linecap="round" opacity="0.7"/></g>';
}

function caveSVG(mode, cap) {
  const gid = kid(), rid = kid(), wall = kid();
  let o = '<svg viewBox="0 0 400 210" role="img" aria-label="' + esc(cap) + '"><defs>' + kGrad(gid, [[0, "#241d28"], [1, "#4a3a35"]]) + kGrad(wall, [[0, "#8a7060"], [1, "#5e4a3c"]]) +
    '<radialGradient id="' + rid + '"><stop offset="0" stop-color="#ffb347" stop-opacity="0.65"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient></defs>' +
    '<rect width="400" height="210" rx="8" fill="url(#' + gid + ')"/>';
  if (mode === "fire") {
    o += '<path d="M0 210V60Q40 12 200 14Q360 12 400 60V210Z" fill="url(#' + wall + ')"/><path d="M120 190V96Q120 52 200 52Q280 52 280 96V190Z" fill="#bfe0f2"/>' +
      '<path d="M120 190V118Q150 98 200 108Q250 96 280 116V190Z" fill="#6aa65c"/><path d="M120 140Q170 120 200 130Q240 116 280 138V190H120Z" fill="#4d8a4a"/><path d="M130 100Q150 80 170 96M230 90Q250 72 268 92" stroke="#fff" stroke-width="5" opacity=".35" stroke-linecap="round"/>' +
      '<path d="M0 190H400V210H0Z" fill="#3d3028"/><ellipse cx="200" cy="196" rx="56" ry="9" fill="#2a2018"/><circle cx="200" cy="170" r="70" fill="url(#' + rid + ')"/>' +
      '<path d="M178 196L200 188L222 196" stroke="#6b4a2f" stroke-width="5" stroke-linecap="round"/>' + kFlame(194, 192, 1.1) + kFlame(208, 192, 0.8) +
      kFigure(110, 200, 0.62, { robe: "#9a7048", trim: "#6b4a2f", item: "spear", pose: "hold" }) + kFigure(300, 200, 0.62, { robe: "#a98258", trim: "#6b4a2f", dir: -1, skin: "#a56a42" });
  } else if (mode === "pigments") {
    o += '<path d="M0 210V40Q40 8 200 10Q360 8 400 40V210Z" fill="url(#' + wall + ')"/>' + horseShape(250, 40, 1.05, "#a8452f") +
      '<path d="M0 150H400V210H0Z" fill="#4a3a30"/><path d="M0 150Q200 140 400 150" stroke="#2a2018" stroke-width="3" fill="none"/>';
    [["Red", "#b3432a"], ["Yellow", "#e0b445"], ["Black", "#1d1d22"], ["Brown", "#7a5230"]].forEach(function (p, i) {
      const cx = 62 + i * 86;
      o += '<ellipse cx="' + cx + '" cy="178" rx="30" ry="9" fill="#8a7a6a"/><path d="M' + (cx - 24) + " 176Q" + cx + " " + (146 - (i % 2) * 6) + " " + (cx + 24) + ' 176Z" fill="' + p[1] + '"/><ellipse cx="' + cx + '" cy="176" rx="24" ry="5" fill="' + p[1] + '"/>' +
        '<rect x="' + (cx - 21) + '" y="194" width="42" height="14" rx="7" fill="#fbfbf4" opacity="0.92"/><text class="svgt" x="' + cx + '" y="205" text-anchor="middle" style="font-size:12px">' + p[0] + "</text>";
    });
    o += '<ellipse cx="330" cy="168" rx="22" ry="7" fill="#9a8a7a"/><rect x="326" y="150" width="30" height="8" rx="4" transform="rotate(-24 340 154)" fill="#7a6a5a"/>';
  } else {
    o += '<path d="M0 210V50Q60 6 200 8Q340 6 400 50V210Z" fill="url(#' + wall + ')"/>';
    for (let i = 0; i < 46; i++) o += '<circle cx="' + ((i * 83) % 400) + '" cy="' + (20 + ((i * 47) % 150)) + '" r="' + (1 + (i % 3) * 0.6) + '" fill="#000" opacity="0.14"/>';
    o += '<circle cx="70" cy="150" r="110" fill="url(#' + rid + ')"/>' + horseShape(86, 62, 1.45, "#c8761f") + horseShape(196, 84, 1.25, "#1d1d22") + horseShape(300, 56, 1.35, "#a8452f", -1) +
      '<path d="M150 150Q164 126 190 134L218 126" fill="none" stroke="#e0b445" stroke-width="5" stroke-linecap="round"/><path d="M232 150q8 -6 16 0t16 0t16 0" stroke="#fbfbf4" stroke-width="3.5" fill="none" opacity="0.7"/>' +
      '<path d="M0 186H400V210H0Z" fill="#3d3028"/>' + kFigure(60, 204, 0.7, { robe: "#9a7048", trim: "#6b4a2f", item: "torch", pose: "up" }) + kFigure(120, 206, 0.55, { robe: "#a98258", trim: "#6b4a2f", skin: "#a56a42" });
  }
  return o + kCap(cap);
}

function toolsSVG(cap) {
  const g = kid();
  return '<svg viewBox="0 0 400 210" role="img" aria-label="' + esc(cap) + '"><defs>' + kGrad(g, [[0, "#d8c9a4"], [1, "#b8a57e"]]) + '</defs><rect width="400" height="210" rx="8" fill="url(#' + g + ')"/>' +
    '<g opacity="0.18">' + [20, 90, 170, 250, 330, 60, 210, 300].map(function (x, i) { return '<circle cx="' + x + '" cy="' + (60 + ((i * 41) % 130)) + '" r="' + (2 + (i % 3)) + '" fill="#5a4630"/>'; }).join("") + "</g>" +
    '<g transform="translate(58,62)"><path d="M10 68Q-2 38 26 10Q52 -8 70 30Q80 62 46 82Q18 90 10 68Z" fill="#8a9097" stroke="#1d2b3a" stroke-width="2.4"/><path d="M26 10L40 40L70 30M40 40L46 82M40 40L10 68" stroke="#5f656c" stroke-width="2" fill="none"/><path d="M26 10Q52 -8 70 30L40 40Z" fill="#aab0b6"/></g>' +
    '<text class="svgt" x="104" y="170" text-anchor="middle" style="font-size:14px">Hand axe</text>' +
    '<g transform="translate(212,34)"><path d="M48 0Q74 40 60 104L36 104Q22 40 48 0Z" fill="#8f959c" stroke="#1d2b3a" stroke-width="2.4"/><path d="M48 6V100" stroke="#5f656c" stroke-width="1.8"/><path d="M40 30L48 38L56 30M38 56L48 64L58 56M38 80L48 88L58 80" stroke="#5f656c" stroke-width="1.5" fill="none"/><path d="M42 104H54V150H42Z" fill="#7a5a3a" stroke="#1d2b3a" stroke-width="2"/><path d="M40 118L56 124M40 130L56 136" stroke="#d8c9a4" stroke-width="2.6"/></g>' +
    '<text class="svgt" x="260" y="198" text-anchor="middle" style="font-size:14px">Flint spear tip</text>' +
    '<g transform="translate(330,70)"><path d="M0 70L50 0" stroke="#efe6d0" stroke-width="5" stroke-linecap="round"/><path d="M0 70L50 0" stroke="#1d2b3a" stroke-width="1.2"/><ellipse cx="46" cy="5" rx="2.2" ry="4" transform="rotate(35 46 5)" fill="#1d2b3a"/></g>' +
    '<text class="svgt" x="352" y="170" text-anchor="middle" style="font-size:14px">Bone needle</text>' + kCap(cap);
}

function gapSVG(cap) {
  return svgOpen(cap, "#fbfbf4") +
    '<rect x="20" y="56" width="270" height="26" rx="6" fill="#c8432f" stroke="' + INK + '" stroke-width="2"/>' + txt(155, 74, "Non-bird dinosaurs", 14, "middle", ";fill:#fbfbf4") +
    '<rect x="372" y="132" width="8" height="26" fill="#2f5fd0" stroke="' + INK + '" stroke-width="2"/>' + txt(330, 150, "Humans", 14, "end") +
    '<path d="M290 69H372V132" fill="none" stroke="' + INK + '" stroke-width="2" stroke-dasharray="6 6"/>' +
    txt(300, 112, "over 65 million years", 14, "end") + txt(200, 198, "Not to scale", 13) + svgTitle(cap);
}

function romeGlyph(i, x, y, on) {
  const f = on ? "#fbfbf4" : "#8a8470";
  if (i === 0) return '<path d="M' + (x - 14) + " " + (y + 8) + "L" + (x - 14) + " " + (y - 8) + "L" + (x - 7) + " " + (y) + "L" + x + " " + (y - 12) + "L" + (x + 7) + " " + y + "L" + (x + 14) + " " + (y - 8) + "L" + (x + 14) + " " + (y + 8) + 'Z" fill="' + f + '"/>';
  if (i === 1) return '<path d="M' + (x - 16) + " " + (y - 10) + "H" + (x + 16) + 'L' + x + " " + (y - 20) + 'Z" fill="' + f + '"/><path d="M' + (x - 12) + " " + (y - 8) + "V" + (y + 12) + "M" + (x - 4) + " " + (y - 8) + "V" + (y + 12) + "M" + (x + 4) + " " + (y - 8) + "V" + (y + 12) + "M" + (x + 12) + " " + (y - 8) + "V" + (y + 12) + '" stroke="' + f + '" stroke-width="3.5"/>';
  return '<path d="M' + (x - 14) + " " + (y + 10) + "C" + (x - 22) + " " + (y - 4) + " " + (x - 10) + " " + (y - 14) + " " + x + " " + (y - 8) + "C" + (x + 10) + " " + (y - 14) + " " + (x + 22) + " " + (y - 4) + " " + (x + 14) + " " + (y + 10) + 'Z" fill="none" stroke="' + f + '" stroke-width="3.5"/><circle cx="' + x + '" cy="' + (y + 2) + '" r="5" fill="' + f + '"/>';
}

function romeStagesSVG(hi, cap) {
  const st = [["Kingdom", "753 to 509 BC"], ["Republic", "509 to 27 BC"], ["Empire", "27 BC to AD 476"]];
  let o = svgOpen(cap, "#fbfbf4");
  st.forEach(function (s, i) {
    const on = hi === "all" || hi === i;
    o += '<rect x="' + (14 + i * 130) + '" y="70" width="120" height="86" rx="10" fill="' + (on ? "#c8761f" : "#e4dfd0") + '" stroke="' + INK + '" stroke-width="2.5"/>' +
      txt(74 + i * 130, 120, s[0], 19, "middle", on ? ";fill:#fbfbf4" : "") + txt(74 + i * 130, 144, s[1], 13, "middle", on ? ";fill:#fbfbf4" : "") + romeGlyph(i, 74 + i * 130, 88, on);
  });
  return o + svgTitle(cap);
}

function italySVG(cap, rome) {
  const boot = "M168 20L196 16L214 30L226 52L248 66L274 92L296 118L286 126L264 112L246 108L254 134L272 158L266 170L246 164L228 146L214 122L206 98L190 82L174 60L162 40Z";
  return '<svg viewBox="0 0 400 210" role="img" aria-label="' + esc(cap) + '">' + kSea() +
    kLand(boot, "#a9c97a") + kLand("M214 184L246 176L252 190L226 196Z", "#a9c97a") + kLand("M138 110L152 106L156 132L142 138Z", "#a9c97a") + kLand("M142 82L150 80L150 98L143 99Z", "#a9c97a") +
    '<path d="M192 78Q206 92 222 110" stroke="#5a8fb0" stroke-width="2" fill="none" opacity="0.5"/>' +
    '<path d="M212 114Q220 112 224 108" stroke="#2f7fc0" stroke-width="3.2" fill="none" stroke-linecap="round"/>' +
    (rome ? kPin(226, 108, "Rome", "start") + '<text class="svgt" x="92" y="140" style="font-size:12px;fill:#1d2b3a" text-anchor="middle">Sardinia</text><text class="svgt" x="232" y="124" style="font-size:12px;fill:#1d2b3a">Tiber</text>' : "") +
    '<text class="svgt" x="60" y="60" style="font-size:14px;fill:#fbfbf4">Mediterranean Sea</text>' + kCap(cap);
}

function empireSVG(cap) {
  const land = "M50 70L120 40L230 46L330 70L370 110L360 150L300 170L200 160L110 170L50 150Z";
  const g = kid();
  return '<svg viewBox="0 0 400 210" role="img" aria-label="' + esc(cap) + '"><defs>' + kGrad(g, [[0, "#e8c26a"], [1, "#c8861f"]]) + "</defs>" + kSea("#9ed0ea", "#6fb2d6") +
    '<path d="' + land + '" fill="url(#' + g + ')" stroke="#f7f0d8" stroke-width="5" stroke-linejoin="round" opacity="0.95"/><path d="' + land + '" fill="url(#' + g + ')" stroke="#1d2b3a" stroke-width="1.8" stroke-linejoin="round"/>' +
    '<path d="M60 30L82 24L88 44L72 58L58 46Z" fill="url(#' + g + ')" stroke="#1d2b3a" stroke-width="1.8" stroke-linejoin="round"/>' +
    '<path d="M110 100Q200 80 300 104Q290 134 210 130Q130 134 110 100Z" fill="#7cc2e0" stroke="#1d2b3a" stroke-width="1.6"/>' +
    '<path d="M50 70L120 40L230 46L330 70L370 110L360 150L300 170L200 160L110 170L50 150Z" fill="none" stroke="#fbfbf4" stroke-width="2" stroke-dasharray="7 6" opacity="0.8"/>' +
    kPin(206, 98, "Rome", "end") + '<text class="svgt" x="62" y="22" style="font-size:12px">Britain</text><text class="svgt" x="262" y="154" style="font-size:12px">Egypt</text><text class="svgt" x="324" y="104" style="font-size:12px">Syria</text>' +
    '<rect x="70" y="182" width="260" height="18" rx="9" fill="#fbfbf4" opacity="0.9"/><text class="svgt" x="200" y="195" text-anchor="middle" style="font-size:12px">Sketch of the empire about AD 200. Not exact.</text>' + kCap(cap);
}

function arch(x, y1, y2, w) { const r = w / 2; return "M" + x + " " + y2 + "V" + (y1 + r) + "A" + r + " " + r + " 0 0 1 " + (x + w) + " " + (y1 + r) + "V" + y2 + "Z"; }

function arcadeSVG(kind, cap) {
  const hg = kid();
  let o = kScene(cap, "#8ec9e8", "#f7e3b8") + kDefs(kGrad(hg, [[0, "#8a7456"], [0.14, "#c7ae82"], [0.5, "#e6d3a6"], [0.86, "#c7ae82"], [1, "#8a7456"]], true)) + kSun(340, 52, 14, "#f6c944") + kCloud(84, 56, 1, 0.8) + kCloud(250, 40, 0.8, 0.7);
  if (kind === "colosseum") {
    o += kHills(150, 6, 0.4, "#9bb77a") + '<rect x="46" y="62" width="308" height="116" fill="url(#' + hg + ')" stroke="#1d2b3a" stroke-width="1.8"/>' +
      '<rect x="46" y="44" width="308" height="18" fill="url(#' + hg + ')" stroke="#1d2b3a" stroke-width="1.8"/>';
    for (let t = 0; t < 3; t++) {
      const y1 = [134, 98, 66][t], y2 = [178, 130, 94][t];
      for (let i = 0; i < 11; i++) o += '<path d="' + arch(58 + i * 27.5, y1, y2, 16) + '" fill="#3f3128"/><path d="' + arch(60 + i * 27.5, y1 + 2, y2, 12) + '" fill="#5a4636" opacity="0.7"/>';
      o += '<rect x="46" y="' + (y2 + 0) + '" width="308" height="3.5" fill="#a8916a" opacity="0.9"/>';
    }
    for (let i = 0; i < 11; i++) o += '<rect x="' + (62 + i * 27.5) + '" y="49" width="7" height="9" fill="#3f3128"/>';
    o += '<path d="M0 178H400V210H0Z" fill="#d9c18f"/><path d="M0 178H400" stroke="#1d2b3a" stroke-width="1.6"/>';
    [[96, "#b3342a"], [150, "#2f5fd0"], [206, "#f2ead6"], [256, "#c8761f"], [304, "#f2ead6"]].forEach(function (p, i) { o += kFigure(p[0], 204 + (i % 2) * 2, 0.34, { robe: p[1], trim: "#e8c26a", dir: i % 2 ? -1 : 1 }); });
  } else {
    o += kHills(118, 10, 1.4, "#a9c88a") + kHills(138, 8, 3.1, "#8eb36f") + '<rect y="176" width="400" height="34" fill="#7cc2e0"/>' +
      [0, 1, 2, 3, 4, 5].map(function (i) { return '<path class="kshim" style="animation-delay:' + i * 0.4 + 's" d="M' + (20 + i * 62) + " " + (190 + (i % 2) * 8) + 'q10 -4 20 0t20 0" stroke="#fff" stroke-width="1.6" fill="none" opacity="0.6"/>'; }).join("");
    // lower tier
    const piers = [18, 90, 162, 234, 306];
    let low = "M0 178V126H400V178Z", up = "M0 126V90H400V126Z";
    for (let i = 0; i < 5; i++) { low += arch(piers[i] + 20, 136, 178, 44); }
    for (let i = 0; i < 10; i++) { up += arch(14 + i * 38, 100, 126, 22); }
    o += '<path d="' + low + '" fill="#d2b98a" fill-rule="evenodd" stroke="#1d2b3a" stroke-width="1.6"/><path d="' + up + '" fill="#dcc596" fill-rule="evenodd" stroke="#1d2b3a" stroke-width="1.6"/>' +
      '<rect x="0" y="82" width="400" height="9" fill="#c4aa78" stroke="#1d2b3a" stroke-width="1.6"/><rect x="0" y="76" width="400" height="7" fill="#7cc2e0" stroke="#1d2b3a" stroke-width="1.2"/>' +
      '<path class="kshim" d="M10 79q12 -3 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0" stroke="#fff" stroke-width="1.4" fill="none" opacity="0.8"/>' +
      '<g opacity="0.22">' + piers.map(function (p) { return '<rect x="' + (p + 62) + '" y="126" width="6" height="52" fill="#1d2b3a"/>'; }).join("") + "</g>";
  }
  return o + kCap(cap);
}

function roadSVG(cap) {
  if (/Layers/.test(cap)) {
    let o = kScene(cap, "#8ec9e8", "#e8f1d8") + kSun(348, 52, 12) + kCloud(90, 56, 0.9, 0.8) + '<rect y="96" width="400" height="114" fill="#7a5a3a"/>';
    const layers = [["Paving stones", "#b8b2a4", 96, 22], ["Gravel", "#a39c8a", 118, 20], ["Packed stone", "#8a8270", 138, 24], ["Earth", "#7a5a3a", 162, 48]];
    layers.forEach(function (l) {
      o += '<rect y="' + l[2] + '" width="400" height="' + l[3] + '" fill="' + l[1] + '"/>';
      for (let i = 0; i < 26; i++) o += '<circle cx="' + ((i * 59 + l[2] * 3) % 400) + '" cy="' + (l[2] + 4 + ((i * 17) % (l[3] - 6))) + '" r="' + (1.2 + (i % 3) * 0.8) + '" fill="#000" opacity="0.18"/>';
    });
    for (let i = 0; i < 9; i++) o += '<path d="M' + (i * 46) + " 96L" + (i * 46 + 40) + " 96L" + (i * 46 + 36) + " 112L" + (i * 46 + 4) + ' 112Z" fill="#c9c3b4" stroke="#1d2b3a" stroke-width="1.2"/>';
    o += '<path d="M0 96H400" stroke="#1d2b3a" stroke-width="2"/>' + kFigure(70, 98, 0.7, { robe: "#b3342a", trim: "#e8c26a", hat: "helmet", item: "shield", pose: "hold" }) + kTree(340, 96, 0.9, "cypress");
    layers.forEach(function (l) { o += '<rect x="196" y="' + (l[2] + l[3] / 2 - 9) + '" width="' + (l[0].length * 7.4 + 14) + '" height="18" rx="9" fill="#fbfbf4" opacity="0.92"/><text class="svgt" x="' + (203) + '" y="' + (l[2] + l[3] / 2 + 4) + '" style="font-size:12px">' + l[0] + "</text>"; });
    return o + kCap(cap);
  }
  let o = kScene(cap, "#8ec9e8", "#f7e3b8") + kSun(70, 60, 12) + kCloud(240, 54, 1, 0.8) + kHills(100, 8, 0.8, "#9bb77a") + kHills(118, 6, 2.4, "#82a863") + '<path d="M0 118H400V210H0Z" fill="#8fb06a"/>' +
    '<path d="M186 116L214 116L330 210H70Z" fill="#b8b2a4" stroke="#1d2b3a" stroke-width="1.8"/>';
  for (let r = 0; r < 7; r++) { const y = 124 + r * r * 1.9 + r * 6; const half = 14 + (y - 116) * 0.55; o += '<path d="M' + (200 - half) + " " + y + "H" + (200 + half) + '" stroke="#7a756a" stroke-width="1.4"/>'; }
  o += '<path d="M200 116V210" stroke="#7a756a" stroke-width="1.2" stroke-dasharray="6 7" opacity="0.7"/>' + kTree(120, 142, 0.8, "cypress") + kTree(300, 146, 0.9, "cypress") + kTree(80, 128, 0.55, "cypress") +
    kFigure(214, 188, 0.72, { robe: "#b3342a", trim: "#e8c26a", hat: "helmet", item: "shield", pose: "hold" }) + kFigure(168, 170, 0.5, { robe: "#b3342a", trim: "#e8c26a", hat: "helmet", item: "spear" });
  return o + kCap(cap);
}

function wallSVG(cap) {
  let o = kScene(cap, "#b8d4e6", "#e6eedc") + kCloud(80, 50, 1, 0.9) + kCloud(290, 40, 1.1, 0.85) + kHills(104, 9, 0.5, "#a7c28a") + kHills(122, 10, 1.6, "#8fb472");
  let d = "";
  for (let x = 0; x <= 400; x += 8) d += (x === 0 ? "M" : "L") + x + " " + (kRidge(122, 10, 1.6, x) - 5).toFixed(1);
  o += '<path d="' + d + '" fill="none" stroke="#1d2b3a" stroke-width="13" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="#c9c0ac" stroke-width="10" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="#a69d88" stroke-width="2" stroke-dasharray="5 7" transform="translate(0 1)"/>';
  [70, 190, 310].forEach(function (x) { const y = kRidge(122, 10, 1.6, x) - 5; o += '<rect x="' + (x - 8) + '" y="' + (y - 20) + '" width="16" height="22" fill="#c9c0ac" stroke="#1d2b3a" stroke-width="1.6"/><rect x="' + (x - 8) + '" y="' + (y - 24) + '" width="16" height="5" fill="#a69d88" stroke="#1d2b3a" stroke-width="1.4"/><rect x="' + (x - 2) + '" y="' + (y - 14) + '" width="4" height="7" fill="#3f3128"/>'; });
  o += kHills(158, 7, 2.2, "#6f9a55") + kFigure(130, 196, 0.6, { robe: "#b3342a", trim: "#e8c26a", hat: "helmet", item: "spear" }) + kFigure(250, 200, 0.64, { robe: "#b3342a", trim: "#e8c26a", hat: "helmet", item: "shield", pose: "hold", dir: -1 });
  return o + kCap(cap);
}

function incaMapSVG(cap) {
  const land = "M250 20L300 30L318 74L300 120L270 150L258 190L238 196L240 140L224 92L236 50Z";
  return '<svg viewBox="0 0 400 210" role="img" aria-label="' + esc(cap) + '">' + kSea() + '<g transform="translate(-6 16) scale(0.92)">' + kLand(land, "#a9c97a") +
    '<path d="M246 40L272 70L262 110L250 150L246 188L236 196L238 140L226 92L236 52Z" fill="#a39a88" opacity="0.8"/>' +
    '<path d="M244 56L260 92L256 128L248 176" stroke="#c8432f" stroke-width="2.4" stroke-dasharray="5 4" fill="none"/>' +
    kPin(262, 128, "Cusco", "start") + '<circle cx="252" cy="52" r="4" fill="#1d2b3a"/><text class="svgt" x="244" y="48" text-anchor="end" style="font-size:12px;fill:#1d2b3a">Quito</text>' +
    '<circle cx="241" cy="176" r="4" fill="#1d2b3a"/><text class="svgt" x="234" y="180" text-anchor="end" style="font-size:12px;fill:#1d2b3a">Santiago</text>' +
    '</g><text class="svgt" x="110" y="130" style="font-size:14px;fill:#fbfbf4" text-anchor="middle">Pacific Ocean</text><text class="svgt" x="352" y="100" text-anchor="end" style="font-size:13px;fill:#1d2b3a">Andes</text>' + kCap(cap);
}

function terraceSVG(cap) {
  const g = kid();
  let o = kScene(cap, "#8fc3e6", "#f4e6c4") + kDefs(kGrad(g, [[0, "#9fd07a"], [1, "#6fa65a"]])) + kSun(66, 54, 12) + kCloud(220, 44, 1.1, 0.8) +
    kHills(96, 8, 0.2, "#7f9bbd") + '<path d="M246 120L274 36L292 52L306 120Z" fill="#5f7d8a" stroke="#1d2b3a" stroke-width="1.6"/><path d="M274 36L282 60L270 70L262 100" stroke="#3e5a66" stroke-width="2" fill="none"/>' +
    kHills(118, 10, 1.1, "#5f8a6a") + '<path d="M0 210V150L60 134L130 120L210 106L300 96L400 90V210Z" fill="#8b8372" stroke="#1d2b3a" stroke-width="1.8"/>';
  for (let i = 0; i < 5; i++) {
    const y = 96 + i * 20, x0 = 400 - (i + 1) * 78;
    o += '<path d="M' + Math.max(0, x0) + " " + y + "L400 " + (y - 6) + "V" + (y + 8) + "L" + Math.max(0, x0) + " " + (y + 14) + 'Z" fill="url(#' + g + ')" stroke="#1d2b3a" stroke-width="1.4"/>' +
      '<path d="M' + Math.max(0, x0) + " " + (y + 14) + "L400 " + (y + 8) + "V" + (y + 20) + "L" + Math.max(0, x0) + " " + (y + 26) + 'Z" fill="#a39a86" stroke="#1d2b3a" stroke-width="1.4"/>';
  }
  [[318, 88], [352, 86]].forEach(function (b) { o += '<rect x="' + b[0] + '" y="' + (b[1] - 14) + '" width="26" height="16" fill="#cfc6b0" stroke="#1d2b3a" stroke-width="1.6"/><path d="M' + (b[0] - 4) + " " + (b[1] - 14) + "L" + (b[0] + 13) + " " + (b[1] - 30) + "L" + (b[0] + 30) + " " + (b[1] - 14) + 'Z" fill="#d6b45a" stroke="#1d2b3a" stroke-width="1.6"/>'; });
  o += llamaShape(130, 150, 0.7, "#efe3c8") + llamaShape(188, 128, 0.55, "#c9a878", -1);
  return o + kCap(cap);
}

function llamaShape(x, y, s, col, flip) {
  return '<g transform="translate(' + x + "," + y + ") scale(" + s * (flip || 1) + "," + s + ')"><ellipse cx="0" cy="2" rx="22" ry="3" fill="#000" opacity=".16"/>' +
    '<path d="M-22 -22C-22 -32 -8 -34 6 -32L14 -30C16 -40 14 -50 14 -58C14 -64 22 -64 22 -58L20 -54C22 -52 26 -52 26 -48C26 -44 22 -46 18 -44C18 -36 20 -30 18 -22L16 0H11L10 -14C4 -12 -4 -12 -10 -14L-12 0H-17L-18 -14C-22 -16 -22 -20 -22 -22Z" fill="' + col + '" stroke="#1d2b3a" stroke-width="2" stroke-linejoin="round"/><path d="M20 -62L18 -70M24 -60L26 -68" stroke="#1d2b3a" stroke-width="2.2" stroke-linecap="round"/></g>';
}

function quipuSVG(cap) {
  const g = kid();
  let o = '<svg viewBox="0 0 400 210" role="img" aria-label="' + esc(cap) + '"><defs>' + kGrad(g, [[0, "#efe6d0"], [1, "#d8c9a4"]]) + '</defs><rect width="400" height="210" rx="8" fill="url(#' + g + ')"/><path d="M36 58H364" stroke="#5a3f28" stroke-width="7" stroke-linecap="round"/>';
  const cols = ["#c8432f", "#2f5fd0", "#e8c26a", "#fbfbf4", "#17856b", "#c8432f", "#2f5fd0", "#e8c26a"];
  for (let i = 0; i < 8; i++) {
    const x = 60 + i * 40, len = 70 + ((i * 37) % 60);
    o += '<path d="M' + x + " 58Q" + (x + 4) + " " + (58 + len / 2) + " " + x + " " + (58 + len) + '" stroke="' + cols[i] + '" stroke-width="4.4" fill="none"/>';
    for (let k = 0; k < 1 + (i % 3); k++) o += '<circle cx="' + x + '" cy="' + (84 + k * 22) + '" r="6.4" fill="' + cols[i] + '" stroke="#1d2b3a" stroke-width="1.8"/><path d="M' + (x - 4) + " " + (84 + k * 22) + "h8" + '" stroke="#1d2b3a" stroke-width="1" opacity=".5"/>';
  }
  return o + '<text class="svgt" x="200" y="196" text-anchor="middle" style="font-size:14px">Knots and colours carry numbers</text>' + kCap(cap);
}
