// Pictures for Greece, the Aztecs and deep time. Built with the kit in 78_scene_kit.js.

const GREECE_LAND = "M150 40L192 34L226 46L240 66L228 84L248 100L262 124L246 134L254 150L236 162L212 156L206 176L186 184L176 166L160 150L166 128L152 110L146 84L152 60Z";

function greeceBase() {
  return kSea() + kLand("M372 0L400 0L400 210L378 210L370 150L352 112L366 66Z", "#d8cfa8") + kLand(GREECE_LAND, "#d9cf9e") +
    kLand("M214 196L252 190L254 200L222 204Z", "#d9cf9e") + kLand("M276 76L290 72L292 96L280 98Z", "#d9cf9e") + kLand("M300 130L312 126L316 140L304 142Z", "#d9cf9e") + kLand("M318 156L330 152L334 166L322 168Z", "#d9cf9e");
}

function greeceMapSVG(cap, hi) {
  const pts = { Athens: [250, 130], Sparta: [196, 164], Olympia: [150, 134], Marathon: [270, 112], Thermopylae: [212, 84] };
  let o = '<svg viewBox="0 0 400 210" role="img" aria-label="' + esc(cap) + '">' + greeceBase();
  Object.keys(pts).forEach(function (k) {
    const on = !hi || hi === k || hi === "all";
    if (on) o += kPin(pts[k][0], pts[k][1], k, k === "Sparta" || k === "Olympia" || k === "Thermopylae" ? "end" : "start");
    else o += '<circle cx="' + pts[k][0] + '" cy="' + pts[k][1] + '" r="3.5" fill="#1d2b3a" opacity="0.7"/>';
  });
  return o + '<text class="svgt" x="62" y="188" text-anchor="middle" style="font-size:13px;fill:#fbfbf4">Ionian Sea</text><text class="svgt" x="318" y="190" text-anchor="middle" style="font-size:13px;fill:#fbfbf4">Aegean Sea</text>' + kCap(cap);
}

function templeSVG(cap) {
  const cg = kid(), hg = kid();
  let o = kScene(cap, "#7fbfe6", "#fbe9c6") + kDefs(kGrad(cg, [[0, "#d8ccb0"], [0.45, "#fff8e6"], [1, "#c9b995"]], true) + kGrad(hg, [[0, "#c9a977"], [1, "#8f6f48"]])) + kSun(334, 54, 13, "#f6c944") + kCloud(84, 50, 1, 0.85) + kCloud(220, 36, 0.8, 0.8);
  o += '<path d="M0 210V158Q40 150 66 134L96 116H304L334 134Q360 150 400 158V210Z" fill="url(#' + hg + ')" stroke="#1d2b3a" stroke-width="1.8"/><path d="M40 160Q70 150 96 120M360 160Q330 150 304 120M0 180Q60 168 100 140M400 180Q340 168 300 140" stroke="#6f5434" stroke-width="1.6" fill="none" opacity="0.5"/>';
  o += '<rect x="96" y="108" width="208" height="8" fill="#efe5cf" stroke="#1d2b3a" stroke-width="1.6"/><rect x="104" y="101" width="192" height="8" fill="#f6eed8" stroke="#1d2b3a" stroke-width="1.6"/>';
  for (let i = 0; i < 8; i++) o += kColumn(114 + i * 24, 58, 13, 43, cg);
  o += '<rect x="106" y="48" width="188" height="9" fill="#efe5cf" stroke="#1d2b3a" stroke-width="1.6"/>';
  for (let i = 0; i < 16; i++) o += '<rect x="' + (110 + i * 11.5) + '" y="50" width="5" height="6" fill="#b7a67c"/>';
  o += '<path d="M102 48L200 18L298 48Z" fill="#f6eed8" stroke="#1d2b3a" stroke-width="1.8" stroke-linejoin="round"/><path d="M118 45L200 24L282 45Z" fill="#d8c9a4"/>' +
    '<path d="M150 44Q165 34 180 44M190 44Q205 32 220 44M230 44Q245 34 260 44" stroke="#8f7a52" stroke-width="2" fill="none"/>';
  o += '<path d="M200 210Q190 176 214 150Q226 134 220 118" stroke="#d8c9a4" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.9"/>' +
    [[20, 168], [34, 176], [58, 170], [330, 170], [352, 178], [376, 168]].map(function (b, i) { return '<rect x="' + b[0] + '" y="' + b[1] + '" width="22" height="' + (i % 2 ? 14 : 18) + '" fill="#efe6d0" stroke="#1d2b3a" stroke-width="1.4"/><rect x="' + b[0] + '" y="' + b[1] + '" width="22" height="4" fill="#c8761f"/>'; }).join("") +
    kTree(112, 170, 0.8, "olive") + kTree(290, 166, 0.7, "olive") + kFigure(208, 176, 0.36, { robe: "#f2ead6", trim: "#2f5fd0" }) + kFigure(222, 152, 0.3, { robe: "#c8761f", trim: "#f2ead6" });
  return o + kCap(cap);
}

function assemblySVG(cap, mode) {
  const hg = kid();
  let o = kScene(cap, "#8ec9e8", "#f7e3b8") + kDefs(kGrad(hg, [[0, "#cdb98a"], [1, "#a38f62"]])) + kSun(344, 50, 12) + kCloud(100, 48, 1, 0.8) + kHills(100, 6, 0.9, "#a9c88a");
  o += '<path d="M10 200Q200 70 390 200Z" fill="url(#' + hg + ')" stroke="#1d2b3a" stroke-width="1.8"/>';
  for (let r = 0; r < 4; r++) o += '<path d="M' + (50 + r * 26) + " " + (186 - r * 8) + "Q200 " + (96 + r * 20) + " " + (350 - r * 26) + " " + (186 - r * 8) + '" stroke="#7a6a46" stroke-width="1.6" fill="none" opacity="0.6"/>';
  const cols = ["#f2ead6", "#c8761f", "#2f5fd0", "#f2ead6", "#b3342a", "#17856b"];
  for (let r = 0; r < 3; r++) for (let i = 0; i < 7 - r; i++) {
    const x = 90 + i * (36 + r * 6) + r * 12, y = 186 - r * 22;
    o += kFigure(x, y, 0.3, { robe: cols[(i + r * 2) % cols.length], trim: "#6b4a2f", pose: mode === "vote" && (i + r) % 2 ? "up" : "down" });
  }
  o += '<rect x="176" y="114" width="48" height="10" fill="#d8c9a4" stroke="#1d2b3a" stroke-width="1.6"/>' + kFigure(200, 114, 0.5, { robe: "#f2ead6", trim: "#2f5fd0", pose: "up" });
  if (mode === "vote") o += '<rect x="144" y="40" width="112" height="24" rx="12" fill="#fbfbf4" stroke="#17856b" stroke-width="2.4"/><text class="svgt" x="200" y="57" text-anchor="middle" style="font-size:15px">Hands up!</text>';
  if (mode === "who") o += '<rect x="30" y="186" width="340" height="20" rx="10" fill="#fbfbf4" opacity="0.94"/><text class="svgt" x="200" y="200" text-anchor="middle" style="font-size:13px">Male citizens over twenty could vote</text>';
  return o + kCap(cap);
}

function persianSVG(cap, hi) {
  const b = { Marathon: [262, 120, "490 BC"], Thermopylae: [208, 84, "480 BC"], Salamis: [248, 142, "480 BC"] };
  let o = '<svg viewBox="0 0 400 210" role="img" aria-label="' + esc(cap) + '">' + greeceBase() +
    '<path d="M398 100C360 96 338 100 318 96" stroke="#b3342a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M326 82L306 96L326 110" fill="none" stroke="#b3342a" stroke-width="6" stroke-linejoin="round"/>' +
    '<text class="svgt" x="372" y="84" text-anchor="middle" style="font-size:13px;fill:#7a1f18">Persia</text>';
  Object.keys(b).forEach(function (k) {
    if (!hi || hi === k) o += kPin(b[k][0], b[k][1], k + " " + b[k][2], k === "Marathon" || k === "Salamis" ? "start" : "end");
    else o += '<circle cx="' + b[k][0] + '" cy="' + b[k][1] + '" r="3.5" fill="#1d2b3a" opacity="0.7"/>';
  });
  return o + kCap(cap);
}

function lakeCitySVG(cap, mode) {
  const pg = kid();
  let o = kScene(cap, "#9fd3ec", "#fbe3b8") + kDefs(kGrad(pg, [[0, "#e6d6b0"], [1, "#c9b488"]])) + kSun(60, 50, 12) + kCloud(250, 46, 1.1, 0.8) +
    kHills(92, 6, 0.3, "#8fa6c8") + kHills(104, 8, 1.7, "#7a96b2") + '<rect y="112" width="400" height="98" fill="#7cc2e0"/>';
  for (let i = 0; i < 10; i++) o += '<path class="kshim" style="animation-delay:' + i * 0.35 + 's" d="M' + (10 + i * 40) + " " + (122 + (i % 4) * 22) + 'q10 -4 20 0t20 0" stroke="#fff" stroke-width="1.6" fill="none" opacity="0.6"/>';
  o += '<ellipse cx="200" cy="140" rx="132" ry="34" fill="#d8c9a4" stroke="#1d2b3a" stroke-width="1.8"/>';
  for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) {
    const x = 84 + i * 26 + r * 6, y = 132 + r * 16;
    if (Math.abs(x - 200) < 30 && r === 0) continue;
    o += '<rect x="' + x + '" y="' + y + '" width="20" height="' + (12 + ((i + r) % 3) * 2) + '" fill="#f1e8d2" stroke="#1d2b3a" stroke-width="1.2"/><rect x="' + x + '" y="' + y + '" width="20" height="3" fill="#c9b488"/>';
  }
  o += '<path d="M80 150H320M200 118V170" stroke="#7cc2e0" stroke-width="3"/>';
  const tiers = [[160, 240, 118], [168, 232, 108], [176, 224, 98], [184, 216, 88]];
  tiers.forEach(function (t) { o += '<rect x="' + t[0] + '" y="' + t[2] + '" width="' + (t[1] - t[0]) + '" height="10" fill="url(#' + pg + ')" stroke="#1d2b3a" stroke-width="1.4"/>'; });
  o += '<path d="M192 118V88M200 118V88M208 118V88" stroke="#b7a67c" stroke-width="1.2"/>' +
    '<rect x="186" y="76" width="12" height="12" fill="#2f6fb0" stroke="#1d2b3a" stroke-width="1.4"/><rect x="202" y="76" width="12" height="12" fill="#b3342a" stroke="#1d2b3a" stroke-width="1.4"/><path d="M184 76L192 68L200 76M200 76L208 68L216 76" fill="#d8c9a4" stroke="#1d2b3a" stroke-width="1.2"/>';
  const fields = mode === "chinampa" || mode === "all" ? 7 : 3;
  for (let i = 0; i < fields; i++) {
    const side = i % 2 ? 1 : -1, x = 200 + side * (110 + Math.floor(i / 2) * 22), y = 150 + (i % 3) * 14;
    o += '<rect x="' + (x - 24) + '" y="' + (y + 12) + '" width="48" height="9" rx="3" fill="#6f4f2f" stroke="#1d2b3a" stroke-width="1.2"/><rect x="' + (x - 24) + '" y="' + (y + 6) + '" width="48" height="7" fill="#7fb35a" stroke="#1d2b3a" stroke-width="1.2"/>' +
      [0, 1, 2, 3, 4].map(function (k) { return '<path d="M' + (x - 18 + k * 9) + " " + (y + 6) + "l2 -8l2 8" + '" stroke="#3f7a32" stroke-width="1.6" fill="none"/>'; }).join("");
  }
  o += '<path d="M140 190Q170 200 200 190Q230 200 260 190L250 184H150Z" fill="#c9a46b" stroke="#1d2b3a" stroke-width="1.6"/>' + kFigure(200, 190, 0.34, { robe: "#f2ead6", trim: "#2f5fd0" });
  return o + kCap(cap);
}

function allianceSVG(cap) {
  const g = kid();
  let o = kScene(cap, "#f6ecd0", "#efe0b8") + kDefs(kGrad(g, [[0, "#e6d6b0"], [1, "#c9b488"]])) + '<path d="M200 66L106 162H294Z" fill="#e8c26a" opacity="0.35" stroke="#1d2b3a" stroke-width="2.4" stroke-dasharray="7 6"/>';
  [[200, 66, "Tenochtitlan"], [106, 162, "Texcoco"], [294, 162, "Tlacopan"]].forEach(function (c) {
    o += '<ellipse cx="' + c[0] + '" cy="' + (c[1] + 6) + '" rx="26" ry="6" fill="#000" opacity=".16"/>';
    for (let t = 0; t < 3; t++) o += '<rect x="' + (c[0] - 22 + t * 5) + '" y="' + (c[1] - 6 - t * 9) + '" width="' + (44 - t * 10) + '" height="9" fill="url(#' + g + ')" stroke="#1d2b3a" stroke-width="1.4"/>';
    o += '<rect x="' + (c[0] - 4) + '" y="' + (c[1] - 32) + '" width="8" height="8" fill="#b3342a" stroke="#1d2b3a" stroke-width="1.2"/>' +
      '<rect x="' + (c[0] - 44) + '" y="' + (c[1] + (c[1] < 100 ? -52 : 12)) + '" width="88" height="19" rx="9" fill="#fbfbf4" opacity="0.94"/><text class="svgt" x="' + c[0] + '" y="' + (c[1] + (c[1] < 100 ? -38 : 26)) + '" text-anchor="middle" style="font-size:13px">' + c[2] + "</text>";
  });
  return o + '<text class="svgt" x="200" y="136" text-anchor="middle" style="font-size:16px">Triple Alliance</text>' + kCap(cap);
}

function mesoMapSVG(cap) {
  const land = "M36 52L130 40L214 50L262 78L300 112L332 118L340 138L318 152L296 144L274 130L250 140L232 162L200 152L168 126L120 102L70 86ZM28 70L44 84L58 122L46 120L32 92Z";
  return '<svg viewBox="0 0 400 210" role="img" aria-label="' + esc(cap) + '">' + kSea() + kLand(land, "#a9c97a") +
    '<path d="M150 70L200 62L246 84L236 104L196 100L164 90Z" fill="#8a9a6a" opacity="0.5"/>' + kPin(190, 104, "Tenochtitlan", "start") +
    '<text class="svgt" x="100" y="150" text-anchor="middle" style="font-size:13px;fill:#fbfbf4">Pacific Ocean</text><text class="svgt" x="332" y="84" text-anchor="middle" style="font-size:13px;fill:#fbfbf4">Gulf of Mexico</text>' + kCap(cap);
}

function codexSVG(cap) {
  const g = kid();
  return '<svg viewBox="0 0 400 210" role="img" aria-label="' + esc(cap) + '"><defs>' + kGrad(g, [[0, "#efe6d0"], [1, "#d8c9a4"]]) + '</defs><rect width="400" height="210" rx="8" fill="url(#' + g + ')"/>' +
    '<rect x="62" y="44" width="276" height="136" rx="6" fill="#fbf3dc" stroke="#1d2b3a" stroke-width="2.4"/><path d="M200 44V180M131 44V180M269 44V180" stroke="#1d2b3a" stroke-width="1.6" opacity="0.5"/>' +
    '<circle cx="96" cy="86" r="16" fill="#e8742f" stroke="#1d2b3a" stroke-width="2"/><path d="M96 66V58M76 86H68M116 86H124M82 72L76 66M110 72L116 66" stroke="#e8742f" stroke-width="3" stroke-linecap="round"/><path d="M78 142H114M82 154H110M86 130H106" stroke="#17856b" stroke-width="5" stroke-linecap="round"/>' +
    '<g transform="translate(166,92)"><circle cx="0" cy="-24" r="10" fill="#b8764a" stroke="#1d2b3a" stroke-width="1.8"/><path d="M-12 -30Q0 -48 12 -30Z" fill="#2f5fd0"/><path d="M-12 -12L12 -12L16 30L-16 30Z" fill="#c8432f" stroke="#1d2b3a" stroke-width="1.8"/><path d="M12 -8L26 -18" stroke="#b8764a" stroke-width="5" stroke-linecap="round"/></g>' +
    '<rect x="214" y="62" width="48" height="30" rx="4" fill="#2f5fd0" stroke="#1d2b3a" stroke-width="2"/><path d="M220 78H256M228 70V86" stroke="#fbfbf4" stroke-width="3"/><path d="M214 124H262M214 138H252M214 152H258" stroke="#a8452f" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M284 70L314 70L314 100L284 100Z" fill="#17856b" stroke="#1d2b3a" stroke-width="2"/><circle cx="299" cy="85" r="7" fill="#e8c26a" stroke="#1d2b3a" stroke-width="1.6"/><path d="M284 130H316M284 144H308" stroke="#e8742f" stroke-width="5" stroke-linecap="round"/>' +
    '<text class="svgt" x="200" y="200" text-anchor="middle" style="font-size:13px">A codex: a painted book</text>' + kCap(cap);
}

function saurop(x, y, s, col, flip) {
  return '<g transform="translate(' + x + "," + y + ") scale(" + s * (flip || 1) + "," + s + ')" fill="' + col + '"><path d="M14 40C14 28 32 24 48 26C58 27 64 30 70 28C74 24 74 14 76 8C77 3 82 2 86 3C90 4 90 8 86 9C83 10 82 12 82 20C82 30 80 36 76 40L76 58L70 58L68 44C62 46 52 46 46 44L44 58L38 58L36 44C30 46 22 46 20 44L16 56L10 58C6 58 5 54 8 52C10 50 12 46 14 40Z"/></g>';
}

function theropod(x, y, s, col, flip) {
  return '<g transform="translate(' + x + "," + y + ") scale(" + s * (flip || 1) + "," + s + ')" fill="' + col + '"><path d="M6 44C18 40 32 34 44 30C52 26 56 16 66 14C74 12 84 14 90 18C95 20 98 24 96 28L88 28C86 31 84 32 80 32L76 36L78 46L74 58L66 58L68 48L62 40C56 42 52 44 50 46L52 58L44 58L40 46L32 44L26 50L6 46Z"/><path d="M80 34L86 40L82 42Z"/></g>';
}

function fern(x, y, s, col) {
  let o = '<g transform="translate(' + x + "," + y + ") scale(" + s + ')" stroke="' + col + '" stroke-width="2" fill="none" stroke-linecap="round"><path d="M0 0Q-2 -22 6 -44"/>';
  for (let i = 1; i < 6; i++) o += '<path d="M' + (-1 + i * 1.2) + " " + (-i * 7) + "l-9 -4M" + (-1 + i * 1.2) + " " + (-i * 7) + "l9 -4" + '"/>';
  return o + "</g>";
}

function periodsSVG(cap, hi) {
  const P3 = [["Triassic", "252 to 201", "#d9b36a", "#b9833a"], ["Jurassic", "201 to 145", "#9cc7a0", "#2f6b46"], ["Cretaceous", "145 to 66", "#a9c0e0", "#2c4a8a"]];
  let o = svgOpen(cap, "#fbf5e4");
  P3.forEach(function (p, i) {
    const on = !hi || hi === p[0], x = 14 + i * 126, g = kid();
    o += kDefs(kGrad(g, [[0, p[2]], [1, "#f6ecd0"]])) + '<g opacity="' + (on ? 1 : 0.4) + '"><rect x="' + x + '" y="40" width="116" height="108" rx="10" fill="url(#' + g + ')" stroke="' + INK + '" stroke-width="2.4"/>' +
      '<path d="M' + x + " 136Q" + (x + 58) + " 124 " + (x + 116) + ' 136V138Q' + (x + 116) + " 148 " + (x + 106) + " 148H" + (x + 10) + "Q" + x + " 148 " + x + ' 138Z" fill="' + p[3] + '" opacity="0.55"/>' +
      fern(x + 14, 138, 0.7, p[3]) + fern(x + 100, 138, 0.8, p[3]) +
      (i === 0 ? theropod(x + 28, 88, 0.62, p[3]) : i === 1 ? saurop(x + 12, 78, 0.9, p[3]) : theropod(x + 14, 66, 0.9, p[3])) +
      '<rect x="' + (x + 6) + '" y="154" width="104" height="50" rx="8" fill="#fbfbf4" stroke="' + INK + '" stroke-width="1.6"/><text class="svgt" x="' + (x + 58) + '" y="170" text-anchor="middle" style="font-size:15px">' + p[0] + '</text><text class="svgt" x="' + (x + 58) + '" y="185" text-anchor="middle" style="font-size:13px">' + p[1] + '</text><text class="svgt" x="' + (x + 58) + '" y="198" text-anchor="middle" style="font-size:10px">million years ago</text></g>';
  });
  return o + svgTitle(cap);
}

function coastSVG(cap) {
  const cl = kid(), arc = kid();
  let o = kScene(cap, "#8fc3e6", "#fbe3c4") + kDefs('<clipPath id="' + cl + '"><path d="M0 210V70L40 62L84 66L130 74L170 92L196 130L204 210Z"/></clipPath>') + kSun(320, 60, 14, "#f6c944") + kCloud(100, 42, 1, 0.85) + kCloud(250, 34, 0.8, 0.75) +
    '<rect y="128" width="400" height="82" fill="#6fb2d6"/>' + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return '<path class="kshim" style="animation-delay:' + i * 0.45 + 's" d="M' + (210 + i * 28) + " " + (140 + (i % 3) * 20) + 'q8 -4 16 0t16 0" stroke="#fff" stroke-width="1.6" fill="none" opacity="0.7"/>'; }).join("");
  o += '<g clip-path="url(#' + cl + ')"><rect width="210" height="210" fill="#cdbf9d"/>';
  [["#d9d4c3", 70], ["#b9a784", 92], ["#8f9aa3", 114], ["#c4b48a", 136], ["#a39278", 160], ["#cdbf9d", 184]].forEach(function (b, i) { o += '<path d="M0 ' + (b[1] - 8 + i * 2) + "L210 " + (b[1] + 18 + i * 2) + "V" + (b[1] + 40) + "L0 " + (b[1] + 14) + 'Z" fill="' + b[0] + '" stroke="#1d2b3a" stroke-width="0.8" opacity="0.95"/>'; });
  o += '<path d="M0 70L40 62L84 66L130 74L170 92L196 130L204 210" fill="none" stroke="#1d2b3a" stroke-width="1.8"/><path d="M0 70L40 62L84 66L130 74L170 92" fill="none" stroke="#5f8f4a" stroke-width="7"/></g>';
  o += '<ellipse cx="150" cy="196" rx="110" ry="14" fill="#e8dcc0" opacity="0.9"/><path d="M0 196Q100 184 210 198V210H0Z" fill="#d8c9a4"/>';
  o += '<path d="M290 150C290 130 300 110 330 106C356 110 366 132 364 150L350 150C350 136 346 126 328 124C312 126 306 136 306 150Z" fill="#cdbf9d" stroke="#1d2b3a" stroke-width="1.8" fill-rule="evenodd"/><path d="M310 120L350 118" stroke="#8f7a52" stroke-width="2" opacity="0.5"/><ellipse cx="327" cy="152" rx="44" ry="6" fill="#fff" opacity="0.6"/>';
  return o + '<text class="svgt" x="110" y="176" text-anchor="middle" style="font-size:12px;fill:#1d2b3a">Cliffs of layered rock</text>' + kCap(cap);
}

function layersSVG(cap, mode) {
  const cols = ["#d8c9a4", "#c9b48a", "#b39b72", "#9c8560", "#7d6a4a"], cl = kid();
  let o = kScene(cap, "#cfe6f2", "#eaf2e6") + kDefs('<clipPath id="' + cl + '"><rect x="30" y="44" width="340" height="156" rx="6"/></clipPath>') + '<g clip-path="url(#' + cl + ')">';
  cols.forEach(function (c, i) {
    const y = 44 + i * 30;
    o += '<path d="M30 ' + y + "Q120 " + (y - 5 + (i % 2) * 10) + " 200 " + y + "T370 " + (y + 2) + "V210H30Z" + '" fill="' + c + '" stroke="#1d2b3a" stroke-width="1"/>';
    for (let k = 0; k < 18; k++) o += '<circle cx="' + (34 + ((k * 61 + i * 17) % 332)) + '" cy="' + (y + 8 + ((k * 23 + i * 7) % 20)) + '" r="' + (0.8 + (k % 3) * 0.6) + '" fill="#000" opacity="0.16"/>';
  });
  if (mode === "fossil" || mode === "all" || mode === "age") {
    let sp = "";
    for (let a = 0; a < 6.3 * 2.6; a += 0.3) sp += (a === 0 ? "M" : "L") + (118 + (3 + a * 1.9) * Math.cos(a)).toFixed(1) + " " + (130 + (3 + a * 1.9) * Math.sin(a)).toFixed(1);
    o += '<path d="' + sp + '" fill="none" stroke="#f6eed8" stroke-width="5" stroke-linecap="round"/><path d="' + sp + '" fill="none" stroke="#1d2b3a" stroke-width="1" opacity="0.5"/>' +
      '<path d="M226 168Q252 150 288 168Q252 186 226 168ZM288 168L306 156V180Z" fill="#f6eed8" stroke="#1d2b3a" stroke-width="1.4"/><path d="M236 168H282M244 160V176M254 158V178M264 159V177M274 162V174" stroke="#8f7a52" stroke-width="1.4"/>' +
      '<g transform="translate(90,178)"><path d="M0 4Q-6 -6 4 -10Q10 -4 20 -2L70 -2Q80 -6 84 -12Q94 -8 88 2Q94 12 82 14Q78 8 70 6L18 6Q8 10 4 14Q-6 12 0 4Z" fill="#f6eed8" stroke="#1d2b3a" stroke-width="1.4"/></g>' +
      '<path d="M296 100C290 90 300 82 310 84C322 82 332 90 328 102Z" fill="#f6eed8" stroke="#1d2b3a" stroke-width="1.4"/><path d="M310 84V100M302 86L304 100M318 85L316 100" stroke="#8f7a52" stroke-width="1.2"/>';
  }
  o += "</g>" + '<rect x="30" y="44" width="340" height="156" rx="6" fill="none" stroke="#1d2b3a" stroke-width="2"/>';
  if (mode === "age" || mode === "all") o += '<rect x="286" y="48" width="78" height="20" rx="10" fill="#fbfbf4" opacity="0.94"/><text class="svgt" x="325" y="62" text-anchor="middle" style="font-size:12px">Newer</text><rect x="286" y="176" width="78" height="20" rx="10" fill="#fbfbf4" opacity="0.94"/><text class="svgt" x="325" y="190" text-anchor="middle" style="font-size:12px">Older</text><path d="M268 74V170" stroke="#1d2b3a" stroke-width="2" opacity="0.5"/><path d="M262 162L268 172L274 162" fill="none" stroke="#1d2b3a" stroke-width="2" opacity="0.5"/>';
  return o + kCap(cap);
}

function citiesSVG(cap, side) {
  const cols = side === "athens" ? ["#17856b", "#d8d2bc"] : side === "sparta" ? ["#d8d2bc", "#a8452f"] : ["#17856b", "#a8452f"];
  return svgOpen(cap, "#f6ecd0") +
    '<rect x="26" y="50" width="160" height="130" rx="10" fill="' + cols[0] + '" opacity="0.28" stroke="#17856b" stroke-width="3"/>' +
    '<rect x="214" y="50" width="160" height="130" rx="10" fill="' + cols[1] + '" opacity="0.28" stroke="#a8452f" stroke-width="3"/>' +
    txt(106, 74, "Athens", 18) + txt(294, 74, "Sparta", 18) +
    txt(106, 108, "Looked outwards", 14) + txt(106, 130, "Democracy", 14) + txt(106, 152, "Led the Delian League", 12) +
    txt(294, 108, "Forbade travel", 14) + txt(294, 130, "Kept outsiders out", 14) + txt(294, 152, "Led the Peloponnesian League", 11) + svgTitle(cap);
}

function deepBarSVG(cap, mark) {
    let o = svgOpen(cap, "#f6ecd0") + '<rect x="20" y="86" width="360" height="30" rx="6" fill="#d8c9a4" stroke="' + INK + '" stroke-width="2.5"/>' +
    '<rect x="330" y="86" width="40" height="30" fill="#17856b" opacity="0.8"/><rect x="376" y="86" width="4" height="30" fill="#c8432f"/>';
  o += txt(20, 76, "Earth forms", 13, "start") + txt(350, 76, "Dinosaurs", 13, "middle");
  o += txt(20, 140, "4.6 billion years ago", 13, "start") + txt(372, 140, "245 to 66 million years ago", 12, "end") + txt(380, 164, "Humans: 300,000 years", 12, "end", ";fill:#c8432f");
  if (mark) o += txt(200, 198, mark, 13);
  return o + svgTitle(cap);
}
