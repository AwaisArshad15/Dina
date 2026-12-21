// Science pictures: lab scenes with glass, liquids, particle views and moving water. Uses the kit in 78_scene_kit.js.

function labScene(cap) {
  const wg = kid();
  return kScene(cap, "#dcebf7", "#f1f6fa") + kDefs(kGrad(wg, [[0, "#d9b27a"], [1, "#b98a52"]])) +
    '<path d="M0 60H400M0 110H400M80 0V150M180 0V150M280 0V150M380 0V150" stroke="#c4d6e6" stroke-width="1" opacity=".5"/>' +
    '<rect y="156" width="400" height="54" fill="url(#' + wg + ')"/><rect y="156" width="400" height="5" fill="#8a6338"/><path d="M0 178H400M0 196H400" stroke="#8a6338" stroke-width="1" opacity=".35"/>';
}

function glassBody(x, y, w, h, r) {
  r = r || 8;
  return "M" + x + " " + y + "V" + (y + h - r) + "Q" + x + " " + (y + h) + " " + (x + r) + " " + (y + h) + "H" + (x + w - r) + "Q" + (x + w) + " " + (y + h) + " " + (x + w) + " " + (y + h - r) + "V" + y;
}

// A glass container with an optional liquid level (0 to 1 of the height).
function glass(x, y, w, h, level, col, r) {
  let o = "";
  const body = glassBody(x, y, w, h, r);
  if (level > 0) {
    const ly = y + h * (1 - level);
    o += '<path d="M' + x + " " + ly + "V" + (y + h - (r || 8)) + "Q" + x + " " + (y + h) + " " + (x + (r || 8)) + " " + (y + h) + "H" + (x + w - (r || 8)) + "Q" + (x + w) + " " + (y + h) + " " + (x + w) + " " + (y + h - (r || 8)) + "V" + ly + 'Z" fill="' + (col || "#5fb3e6") + '" opacity="0.9"/>' +
      '<path class="kshim" d="M' + (x + 3) + " " + ly + "q" + w / 4 + " -3 " + w / 2 + " 0t" + w / 2 + ' 0" stroke="#fff" stroke-width="1.6" fill="none"/>';
  }
  return o + '<path d="' + body + '" fill="#e8f4fb" opacity="0.38"/><path d="' + body + '" fill="none" stroke="#1d2b3a" stroke-width="2.2" stroke-linecap="round"/>' +
    '<rect x="' + (x + 4) + '" y="' + (y + 6) + '" width="4" height="' + Math.max(8, h - 22) + '" rx="2" fill="#fff" opacity="0.65"/>';
}

function rockShape(x, y, s) {
  return '<g transform="translate(' + x + "," + y + ") scale(" + s + ')"><path d="M0 24L8 4L26 0L40 10L44 26L24 32Z" fill="#9aa0a6" stroke="#1d2b3a" stroke-width="1.8" stroke-linejoin="round"/><path d="M8 4L26 0L24 14L0 24Z" fill="#c4c9ce"/><path d="M24 14L40 10L44 26L24 32Z" fill="#6f757b"/><path d="M26 0L24 14L8 4" stroke="#1d2b3a" stroke-width="1" fill="none" opacity=".5"/></g>';
}

function arrowRight(x, y, len, col) {
  return '<path d="M' + x + " " + y + "H" + (x + len) + '" stroke="' + (col || "#1d2b3a") + '" stroke-width="4" stroke-linecap="round"/><path d="M' + (x + len - 10) + " " + (y - 8) + "L" + (x + len) + " " + y + "L" + (x + len - 10) + " " + (y + 8) + '" fill="none" stroke="' + (col || "#1d2b3a") + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
}

// Dots for particle views. mode: solid (tidy rows), liquid (packed but loose), gas (far apart).
function particleDots(cx, cy, r, mode) {
  let o = "";
  if (mode === "solid") {
    for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) if (i * i + j * j <= 5) o += '<circle cx="' + (cx + i * r * 0.3) + '" cy="' + (cy + j * r * 0.3) + '" r="' + r * 0.13 + '" fill="#7a8087" stroke="#1d2b3a" stroke-width="1"/>';
  } else if (mode === "liquid") {
    const p = [[-.45, .3], [-.15, .2], [.15, .32], [.45, .22], [-.55, .02], [-.28, -.02], [.02, .06], [.3, -.04], [.55, -.1], [-.4, -.28], [-.12, -.22], [.18, -.3], [.4, -.4], [-.2, .52], [.2, .56]];
    p.forEach(function (d, i) { o += '<circle cx="' + (cx + d[0] * r * 0.8) + '" cy="' + (cy + d[1] * r * 0.8) + '" r="' + r * 0.13 + '" fill="#2f7fc0" stroke="#1d2b3a" stroke-width="1"/>'; });
  } else {
    [[-.55, -.4], [.2, -.55], [.55, .1], [-.2, .15], [-.6, .5], [.25, .55]].forEach(function (d) { o += '<circle cx="' + (cx + d[0] * r) + '" cy="' + (cy + d[1] * r) + '" r="' + r * 0.12 + '" fill="#2f5fd0" stroke="#1d2b3a" stroke-width="1"/>'; });
  }
  return o;
}

function particleInset(cx, cy, r, mode, label) {
  const id = kid();
  return '<clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 2) + '"/></clipPath><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fbfbf4" stroke="#1d2b3a" stroke-width="2.4"/><g clip-path="url(#' + id + ')">' + particleDots(cx, cy, r, mode) + "</g>" +
    (label ? pill(cx, cy + r + 15, label, 11) : "");
}

function jarsSVG(kind) {
  const cap = kind === "rock" ? "A solid keeps its shape" : "A liquid takes the shape of its container";
  let o = labScene(cap) + glass(52, 70, 56, 86, 0, "", 6) + arrowRight(128, 118, 46) + '<path d="M196 116H342V146Q342 156 332 156H206Q196 156 196 146Z" fill="#e8f4fb" opacity=".38"/>';
  if (kind === "rock") {
    o += rockShape(60, 128, 0.9) + '<path d="M196 116V146Q196 156 206 156H332Q342 156 342 146V116" fill="none" stroke="#1d2b3a" stroke-width="2.2"/>' + rockShape(250, 128, 0.9) + particleInset(300, 66, 32, "solid", "Solid: tight and tidy");
  } else {
    o = labScene(cap) + glass(52, 70, 56, 86, 0.62, "#5fb3e6", 6) + arrowRight(128, 118, 46) +
      '<path d="M196 138H342V146Q342 156 332 156H206Q196 156 196 146Z" fill="#5fb3e6" opacity=".92"/><path d="M196 116V146Q196 156 206 156H332Q342 156 342 146V116" fill="none" stroke="#1d2b3a" stroke-width="2.2"/><path class="kshim" d="M200 138q20 -3 40 0t40 0t40 0" stroke="#fff" stroke-width="1.6" fill="none"/>' + particleInset(300, 66, 32, "liquid", "Liquid: close but loose");
  }
  return o + kCap(cap);
}

function testsSVG() {
  const cap = "Three tests";
  let o = labScene(cap);
  [[10, "Shape test"], [140, "Pour test"], [270, "Lid test"]].forEach(function (p) { o += '<rect x="' + p[0] + '" y="44" width="120" height="136" rx="10" fill="#fbfbf4" opacity="0.9" stroke="#1d2b3a" stroke-width="2"/>' + pill(p[0] + 60, 66, p[1], 13); });
  o += glass(24, 96, 36, 66, 0) + rockShape(26, 136, 0.55) + arrowRight(66, 128, 14) + '<path d="M86 134H116V150Q116 158 108 158H94Q86 158 86 150Z" fill="#e8f4fb" opacity=".5" stroke="#1d2b3a" stroke-width="2"/>' + rockShape(90, 138, 0.45);
  o += '<g transform="rotate(40 176 112)">' + glass(160, 90, 32, 52, 0.6, "#5fb3e6", 4) + '</g><path d="M158 150Q176 162 200 152" stroke="#5fb3e6" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M214 140H246V156H214Z" fill="#5fb3e6" opacity=".9" stroke="#1d2b3a" stroke-width="1.6"/>';
  o += glass(290, 116, 44, 52, 0, "", 5) + '<rect x="340" y="152" width="22" height="8" rx="2" fill="#9aa0a6" stroke="#1d2b3a" stroke-width="1.4"/>' + [[300, 100], [316, 88], [338, 104], [352, 90], [326, 126]].map(function (d) { return '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="5" fill="#2f5fd0" stroke="#1d2b3a" stroke-width="1"/>'; }).join("");
  return o + kCap(cap);
}

function lidSVG() {
  const cap = "The gas spreads through the room";
  let o = kScene(cap, "#f4f7ec", "#e6eddc") + '<rect x="0" y="168" width="400" height="42" fill="#c9a46b"/><rect x="0" y="168" width="400" height="5" fill="#8a6338"/>' + glass(176, 118, 48, 50, 0, "", 5) + '<rect x="232" y="158" width="26" height="9" rx="2" fill="#9aa0a6" stroke="#1d2b3a" stroke-width="1.4"/>';
  [[60, 60], [120, 100], [200, 50], [270, 90], [340, 60], [90, 140], [160, 90], [320, 130], [240, 140], [360, 150], [40, 150], [140, 140], [220, 100], [290, 56], [70, 96]].forEach(function (p, i) { o += '<circle class="kglow" style="animation-delay:' + (i % 5) * 0.5 + 's" cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#2f5fd0" stroke="#1d2b3a" stroke-width="1"/>'; });
  return o + kCap(cap);
}

function closedJarSVG() {
  const cap = "A closed jar of gas";
  let o = labScene(cap) + glass(150, 62, 100, 94, 0, "", 8) + '<rect x="146" y="50" width="108" height="14" rx="4" fill="#9aa0a6" stroke="#1d2b3a" stroke-width="2"/>';
  [[176, 90], [210, 80], [232, 112], [186, 124], [214, 136], [170, 108], [236, 90]].forEach(function (p) { o += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#2f5fd0" stroke="#1d2b3a" stroke-width="1"/>'; });
  return o + pill(200, 184, "The lid is on", 12) + kCap(cap);
}

function gasTankSVG() {
  const cap = "A gas tank and an empty box";
  let o = labScene(cap) + '<rect x="190" y="58" width="190" height="98" rx="8" fill="#e8f4fb" opacity=".5" stroke="#1d2b3a" stroke-width="2.4"/><rect x="194" y="64" width="5" height="80" rx="2" fill="#fff" opacity=".7"/>' +
    '<rect x="36" y="82" width="64" height="74" rx="22" fill="#e8b02a" stroke="#1d2b3a" stroke-width="2.4"/><rect x="58" y="68" width="20" height="16" rx="3" fill="#9aa0a6" stroke="#1d2b3a" stroke-width="2"/><path d="M78 74H190" stroke="#1d2b3a" stroke-width="3" stroke-dasharray="6 6"/><path d="M46 100Q58 92 70 100" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>' + pill(285, 176, "An empty box", 12) + pill(68, 176, "Gas tank", 12);
  return o + kCap(cap);
}

function emptyTableSVG() {
  const cap = "A table with nothing on it yet";
  return labScene(cap) + '<g transform="rotate(-24 120 90)"><path d="M92 62H148L140 112Q120 122 100 112Z" fill="#c8432f" stroke="#1d2b3a" stroke-width="2.2"/><path d="M96 70H144" stroke="#fff" stroke-width="3" opacity=".4"/><path d="M96 66H144L142 78H98Z" fill="#e2c27d"/></g>' +
    '<path d="M150 108Q170 118 176 136" stroke="#e2c27d" stroke-width="5" stroke-dasharray="3 5" fill="none" opacity=".0"/><text class="svgt" x="260" y="126" text-anchor="middle" style="font-size:56px;fill:#fbfbf4;stroke:#1d2b3a;stroke-width:1.6;paint-order:stroke">?</text>' + pill(200, 184, "A cup of sand is about to be poured", 12) + kCap(cap);
}

function statesPanelsSVG() {
  const cap = "Three states of matter";
  let o = labScene(cap);
  [[10, "Solid", "solid"], [140, "Liquid", "liquid"], [270, "Gas", "gas"]].forEach(function (p, i) {
    o += '<rect x="' + p[0] + '" y="44" width="120" height="146" rx="10" fill="#fbfbf4" opacity="0.92" stroke="#1d2b3a" stroke-width="2"/>' + pill(p[0] + 60, 66, p[1], 14);
    o += particleInset(p[0] + 60, 104, 28, p[2]);
    if (i === 0) o += glass(p[0] + 16, 138, 36, 40, 0, "", 5) + rockShape(p[0] + 20, 154, 0.5) + glass(p[0] + 64, 150, 40, 28, 0, "", 5) + rockShape(p[0] + 72, 160, 0.4);
    if (i === 1) o += glass(p[0] + 16, 138, 36, 40, 0.65, "#5fb3e6", 5) + glass(p[0] + 64, 150, 40, 28, 0.55, "#5fb3e6", 5);
    if (i === 2) o += glass(p[0] + 16, 138, 36, 40, 0, "", 5) + '<circle cx="' + (p[0] + 34) + '" cy="156" r="3.4" fill="#2f5fd0"/><circle cx="' + (p[0] + 28) + '" cy="164" r="3.4" fill="#2f5fd0"/><circle cx="' + (p[0] + 40) + '" cy="168" r="3.4" fill="#2f5fd0"/>' + glass(p[0] + 64, 150, 40, 28, 0, "", 5) + '<circle cx="' + (p[0] + 80) + '" cy="164" r="3.4" fill="#2f5fd0"/><circle cx="' + (p[0] + 92) + '" cy="168" r="3.4" fill="#2f5fd0"/>';
  });
  return o + kCap(cap);
}

function bowlsSVG() { return bowlsScene(false); }
function bowlsAfterSVG() { return bowlsScene(true); }
function bowlsScene(after) {
  const cap = "Same water, two containers";
  let o = labScene(cap) + glass(66, 56, 52, 100, after ? 0.04 : 0.8, "#5fb3e6", 6) + arrowRight(140, 108, 44);
  o += '<path d="M200 118H372V142Q372 156 358 156H214Q200 156 200 142Z" fill="#e8f4fb" opacity=".4"/>';
  if (after) o += '<path d="M202 138H370V142Q370 154 358 154H214Q202 154 202 142Z" fill="#5fb3e6" opacity=".92"/><path class="kshim" d="M208 138q24 -3 48 0t48 0t48 0" stroke="#fff" stroke-width="1.6" fill="none"/>';
  o += '<path d="M200 118V142Q200 156 214 156H358Q372 156 372 142V118" fill="none" stroke="#1d2b3a" stroke-width="2.2"/>' + pill(92, 178, "Tall glass", 12) + pill(286, 178, "Wide bowl", 12);
  return o + kCap(cap);
}

function syringeSVG(kind, stage) {
  const head = stage === "before" ? 150 : kind === "air" ? 270 : 158;
  const cap = kind === "air" ? "A syringe of air" : "A syringe of water";
  let o = labScene(cap) + '<rect x="120" y="84" width="220" height="50" rx="6" fill="#e8f4fb" opacity=".55"/>' + (kind === "water" ? '<rect x="' + (head + 14) + '" y="86" width="' + (338 - head - 14) + '" height="46" fill="#5fb3e6" opacity=".92"/>' : "");
  if (kind === "air") for (let k = 0; k < 12; k++) { const lo = head + 22, hi = 326, x = lo + ((k * 37) % 100) / 100 * (hi - lo), y = 94 + ((k * 53) % 100) / 100 * 30; o += '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="4.5" fill="#2f5fd0" stroke="#1d2b3a" stroke-width="1"/>'; }
  o += '<rect x="120" y="84" width="220" height="50" rx="6" fill="none" stroke="#1d2b3a" stroke-width="2.4"/><path d="M130 90H' + (head - 4) + '" stroke="#fff" stroke-width="3" opacity=".6"/>' +
    '<rect x="340" y="102" width="40" height="14" fill="#9aa0a6" stroke="#1d2b3a" stroke-width="2"/><rect x="376" y="96" width="8" height="26" rx="2" fill="#e86f6f" stroke="#1d2b3a" stroke-width="2"/>' +
    '<rect x="' + head + '" y="86" width="14" height="46" fill="#4a4a52" stroke="#1d2b3a" stroke-width="2"/><rect x="' + (head - 90) + '" y="103" width="90" height="10" fill="#d8d8de" stroke="#1d2b3a" stroke-width="2"/><rect x="' + (head - 102) + '" y="94" width="12" height="28" rx="4" fill="#4a4a52" stroke="#1d2b3a" stroke-width="2"/>';
  o += pill(kind === "air" ? 230 : 230, 160, stage === "before" ? "Push the plunger in" : (kind === "air" ? "The air squashes" : "The water hardly squashes"), 12);
  return o + kCap(cap);
}

function sandSVG(kind) {
  const cap = kind === "pile" ? "Sand poured on a table" : "Sand and water compared";
  let o = labScene(cap) + '<rect y="146" width="400" height="14" fill="#c9a46b"/>';
  const heap = function (x) {
    let h = '<path d="M' + x + " 146Q" + (x + 30) + " 140 " + (x + 60) + " 98Q" + (x + 90) + " 140 " + (x + 120) + ' 146Z" fill="#e2c27d" stroke="#1d2b3a" stroke-width="2"/>';
    for (let k = 0; k < 18; k++) h += '<circle cx="' + (x + 24 + (k * 17) % 74) + '" cy="' + (112 + (k * 11) % 30) + '" r="1.8" fill="#b8944a"/>';
    return h + '<path d="M' + (x + 60) + ' 56V96" stroke="#e2c27d" stroke-width="5" stroke-dasharray="3 5"/><path d="M' + (x + 44) + " 44H" + (x + 76) + "L" + (x + 70) + " 58H" + (x + 50) + 'Z" fill="#c8432f" stroke="#1d2b3a" stroke-width="2"/>';
  };
  if (kind === "pile") o += heap(140) + pill(200, 176, "Sand stays in a heap", 12);
  else o += heap(30) + '<path d="M230 146Q300 136 370 146Z" fill="#5fb3e6" stroke="#1d2b3a" stroke-width="2"/><path d="M300 56V138" stroke="#5fb3e6" stroke-width="5" stroke-dasharray="3 5"/><path d="M284 44H316L310 58H290Z" fill="#5fb3e6" stroke="#1d2b3a" stroke-width="2"/>' + pill(90, 176, "Sand: a heap", 12) + pill(300, 176, "Water: flat", 12);
  return o + kCap(cap);
}

function partsSVG() {
  const cap = "A good explanation";
  let o = labScene(cap);
  [[16, "I tested", "#dfe8fb", "test"], [146, "I saw", "#d4ede4", "eye"], [276, "So it is", "#ecd9f2", "bulb"]].forEach(function (p, i) {
    o += '<rect x="' + p[0] + '" y="56" width="108" height="112" rx="12" fill="' + p[2] + '" stroke="#1d2b3a" stroke-width="2.4"/>';
    const cx = p[0] + 54;
    if (p[3] === "test") o += '<path d="M' + (cx - 10) + " 78V120Q" + (cx - 10) + " 132 " + cx + " 132Q" + (cx + 10) + " 132 " + (cx + 10) + ' 120V78" fill="#e8f4fb" stroke="#1d2b3a" stroke-width="2.4"/><path d="M' + (cx - 10) + " 104H" + (cx + 10) + "V120Q" + (cx + 10) + " 132 " + cx + " 132Q" + (cx - 10) + " 132 " + (cx - 10) + ' 120Z" fill="#5fb3e6"/>';
    if (p[3] === "eye") o += '<path d="M' + (cx - 28) + " 104Q" + cx + " 74 " + (cx + 28) + ' 104Q' + cx + ' 134 ' + (cx - 28) + ' 104Z" fill="#fff" stroke="#1d2b3a" stroke-width="2.4"/><circle cx="' + cx + '" cy="104" r="11" fill="#2f5fd0" stroke="#1d2b3a" stroke-width="2"/><circle cx="' + cx + '" cy="104" r="4.5" fill="#1d2b3a"/>';
    if (p[3] === "bulb") o += '<circle cx="' + cx + '" cy="98" r="19" fill="#f6d65a" stroke="#1d2b3a" stroke-width="2.4"/><rect x="' + (cx - 9) + '" y="116" width="18" height="12" rx="3" fill="#9aa0a6" stroke="#1d2b3a" stroke-width="2"/><path d="M' + (cx - 30) + " 76l-8 -6M" + (cx + 30) + " 76l8 -6M" + cx + ' 70v-9" stroke="#e8a82a" stroke-width="3" stroke-linecap="round"/>';
    o += '<text class="svgt" x="' + cx + '" y="156" text-anchor="middle" style="font-size:17px">' + p[1] + "</text>";
    if (i < 2) o += arrowRight(p[0] + 110, 112, 18);
  });
  return o + kCap(cap);
}

function mysterySVG() {
  const cap = "A mystery material";
  let o = labScene(cap) + glass(150, 64, 100, 92, 0.55, "#b7a8d9", 8) + '<rect x="146" y="52" width="108" height="14" rx="4" fill="#9aa0a6" stroke="#1d2b3a" stroke-width="2"/>' +
    '<text class="svgt" x="200" y="130" text-anchor="middle" style="font-size:44px;fill:#fbfbf4;stroke:#1d2b3a;stroke-width:1.4;paint-order:stroke">?</text>' +
    '<g transform="translate(300,110)"><circle r="20" fill="#e8f4fb" opacity=".6" stroke="#1d2b3a" stroke-width="3"/><path d="M14 14L34 34" stroke="#6b4a2f" stroke-width="6" stroke-linecap="round"/></g>' + pill(200, 180, "What is it?", 13);
  return o + kCap(cap);
}

// Changing state, temperature and the water cycle.
function stateChangeSVG(hi, cap) {
  const on = function (k) { return hi === k || hi === "all"; };
  let o = labScene(cap);
  const card = function (x, label, mode, fill) {
    return '<rect x="' + x + '" y="46" width="92" height="116" rx="12" fill="' + fill + '" stroke="#1d2b3a" stroke-width="2.4"/>' + pill(x + 46, 70, label, 14) + particleInset(x + 46, 112, 26, mode);
  };
  o += card(12, "Solid", "solid", "#e9e4d4") + card(154, "Liquid", "liquid", "#dcedf8") + card(296, "Gas", "gas", "#eef3f6");
  const arrow = function (x1, x2, y, label, hot, k) {
    const col = on(k) ? (hot ? "#c8432f" : "#2f5fd0") : "#b6b6b6", d = x2 > x1 ? 1 : -1;
    return '<path d="M' + x1 + " " + y + "H" + x2 + '" stroke="' + col + '" stroke-width="4" stroke-linecap="round"/><path d="M' + (x2 - 8 * d) + " " + (y - 7) + "L" + x2 + " " + y + "L" + (x2 - 8 * d) + " " + (y + 7) + '" fill="none" stroke="' + col + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' + '<text class="svgt" x="' + ((x1 + x2) / 2) + '" y="' + (y + (hot ? -8 : 18)) + '" text-anchor="middle" style="font-size:10px;fill:' + col + '">' + label + "</text>";
  };
  if (hi !== "none") o += arrow(106, 152, 96, "melting", true, "melt") + arrow(152, 106, 126, "freezing", false, "freeze") + arrow(248, 294, 96, "evaporation", true, "evap") + arrow(294, 248, 126, "condensation", false, "cond");
  if (hi === "all") o += pill(200, 184, "Heating goes right. Cooling goes left.", 13);
  return o + kCap(cap);
}

function thermoSVG(t, cap, label) {
  const top = 50, bot = 168, tt = Math.max(-10, Math.min(110, t));
  const y = bot - (tt + 10) / 120 * (bot - top);
  let o = labScene(cap) + '<rect x="176" y="44" width="24" height="132" rx="12" fill="#fbfbf4" stroke="#1d2b3a" stroke-width="2.4"/><circle cx="188" cy="180" r="15" fill="#c8432f" stroke="#1d2b3a" stroke-width="2.4"/><rect x="182" y="' + y + '" width="12" height="' + (180 - y) + '" fill="#c8432f"/><rect x="183" y="' + y + '" width="3" height="' + (170 - y) + '" fill="#fff" opacity=".5"/>';
  [[0, "0°C"], [100, "100°C"]].forEach(function (m) { const ym = bot - (m[0] + 10) / 120 * (bot - top); o += '<path d="M204 ' + ym + 'H220" stroke="#1d2b3a" stroke-width="2.4"/><text class="svgt" x="226" y="' + (ym + 5) + '" style="font-size:14px">' + m[1] + "</text>"; });
  const state = tt < 0 ? "solid" : tt < 100 ? "liquid" : "gas";
  o += particleInset(92, 108, 38, state, state === "solid" ? "Ice" : state === "liquid" ? "Water" : "Steam");
  if (label) o += pill(310, 112, label, 13);
  return o + kCap(cap);
}

function washingLine() {
  let o = '<path d="M20 60V150M380 60V150" stroke="#6b4a2f" stroke-width="5"/><path d="M20 66Q200 92 380 66" stroke="#1d2b3a" stroke-width="2" fill="none"/>';
  [[80, "#e86f6f"], [150, "#5b8fd9"], [230, "#f2d96a"], [300, "#8fc86a"]].forEach(function (c, i) { o += '<path d="M' + c[0] + " " + (74 + i % 2) + "h34v44q-17 8 -34 0Z" + '" fill="' + c[1] + '" stroke="#1d2b3a" stroke-width="1.8"/>'; });
  return o;
}

function waterCycleSVG(hi, cap) {
  const c = function (k, base) { return hi === k || hi === "all" ? base : "#aab4bc"; };
  const mg = kid(), sg = kid();
  let o = kScene(cap, "#bfe0f4", "#eaf4fa") + kDefs(kGrad(mg, [[0, "#9a9fa8"], [1, "#6c727c"]]) + kGrad(sg, [[0, "#6bbbea"], [1, "#2f7fc0"]])) + kSun(350, 48, 14) + kCloud(70, 44, 0.9, 0.7);
  if (/Washing/.test(cap)) {
    return o + kHills(130, 5, 1.2, "#8fbf6a") + '<rect y="164" width="400" height="46" fill="#7fae5a"/>' + washingLine() + [0, 1, 2].map(function (i) { return '<path class="kdrift" d="M' + (100 + i * 70) + " 68q-4 -14 2 -26q4 -8 -2 -16" + '" stroke="#5aa0d0" stroke-width="2.4" fill="none" stroke-dasharray="3 4" opacity=".8"/>'; }).join("") + pill(200, 180, "Water leaves the washing as vapour", 12) + kCap(cap);
  }
  if (/window/i.test(cap)) {
    return kScene(cap, "#dcebf7", "#f1f6fa") + '<rect x="200" y="50" width="160" height="124" rx="6" fill="#bfe0f4" stroke="#1d2b3a" stroke-width="4"/><path d="M280 50V174M200 112H360" stroke="#1d2b3a" stroke-width="3"/>' +
      [[220, 70], [244, 96], [250, 140], [300, 80], [320, 130], [340, 160], [230, 152], [310, 156]].map(function (d) { return '<path d="M' + d[0] + " " + d[1] + 'q-4 7 0 10q4 -3 0 -10Z" fill="#4aa3dc" stroke="#1d2b3a" stroke-width="1"/>'; }).join("") +
      '<path d="M60 160Q60 110 100 110Q140 110 140 160Z" fill="#c9ccd2" stroke="#1d2b3a" stroke-width="2.4"/><path d="M140 130Q166 124 170 110" stroke="#c9ccd2" stroke-width="8" fill="none" stroke-linecap="round"/><rect x="50" y="160" width="100" height="8" fill="#6b4a2f"/>' +
      [0, 1, 2].map(function (i) { return '<path class="kdrift" d="M' + (100 + i * 16) + " 100q-8 -20 6 -34q8 -10 0 -26" + '" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/>'; }).join("") + pill(120, 190, "Steam from a kettle", 12) + pill(280, 190, "Drops on cold glass", 12) + kCap(cap);
  }
  o += '<path d="M0 150L70 80L110 118L170 60L230 130L260 104L330 150Z" fill="url(#' + mg + ')" stroke="#1d2b3a" stroke-width="1.8"/><path d="M170 60L158 78L172 72L184 82Z M70 80L60 94L72 90Z" fill="#fff"/>' +
    '<path d="M0 150H400V210H0Z" fill="url(#' + sg + ')"/><path d="M168 78Q190 110 176 140Q166 152 190 160" stroke="#6bbbea" stroke-width="5" fill="none" stroke-linecap="round"/><path class="kshim" d="M0 168q20 -4 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0" stroke="#fff" stroke-width="1.6" fill="none"/>' +
    '<path d="M250 70Q258 46 286 50Q300 30 328 48Q358 46 354 72Q330 84 290 82Q262 82 250 70Z" fill="' + (hi === "cond" || hi === "prec" || hi === "all" ? "#fbfbf4" : "#d7dde2") + '" stroke="#1d2b3a" stroke-width="2"/>';
  const arrow = function (d, col, tx, ty, t, anchor) { return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="4" stroke-dasharray="7 6" stroke-linecap="round"/>' + pill(tx, ty, t, 12).replace('fill="#fbfbf4"', 'fill="' + "#fbfbf4" + '"'); };
  o += arrow("M110 150V100Q116 80 150 74", c("evap", "#c8432f"), 112, 126, "evaporation") + arrow("M200 66Q226 60 252 72", c("cond", "#2f5fd0"), 214, 52, "condensation") + arrow("M300 92V136", c("prec", "#2f5fd0"), 326, 118, "precipitation");
  for (let k = 0; k < 5; k++) o += '<path class="kshim" style="animation-delay:' + k * 0.3 + 's" d="M' + (276 + k * 12) + " " + (92 + (k % 2) * 10) + 'v10" stroke="' + c("prec", "#2f7fc0") + '" stroke-width="2.4" stroke-linecap="round"/>';
  return o + pill(200, 190, "Collection: rivers, lakes and the sea", 12) + kCap(cap);
}
