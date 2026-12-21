// Shared helpers and pictures for the earliest-civilisation topics (Sumer, Indus, Shang).

function P(q, options, correct, why) { return { q: q, options: options, correct: correct, why: why }; }
function Q(q, a, ws, why, src, spiral) {
  const o = { q: q, a: a, w: ws.map(function (w) { return { t: w[0], tag: w[1] }; }), why: why, src: src };
  if (spiral) o.spiral = true;
  return o;
}
function SL(lead, a, ws, hint) { return { lead: lead, a: a, w: ws.map(function (w) { return { t: w[0], tag: w[1] }; }), hint: hint }; }
function CL(story, q, a, ws, why, src) { const o = Q(q, a, ws, why, src); o.story = story; return o; }

const INK = "#1d2b3a";
function svgOpen(cap, bg) { return '<svg viewBox="0 0 400 210" role="img" aria-label="' + esc(cap) + '"><rect width="400" height="210" rx="8" fill="' + (bg || "#f6ecd0") + '"/>'; }
function svgTitle(cap) { return '<text class="svgt" x="200" y="22" text-anchor="middle" style="font-size:17px">' + esc(cap) + "</text></svg>"; }
function txt(x, y, t, size, anchor, extra) { return '<text class="svgt" x="' + x + '" y="' + y + '" text-anchor="' + (anchor || "middle") + '" style="font-size:' + (size || 15) + "px" + (extra || "") + '">' + esc(t) + "</text>"; }

function riverPath(x1, y1, x2, y2, wob) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  return "M" + x1 + " " + y1 + "Q" + (mx + wob) + " " + (my - 30) + " " + mx + " " + my + "T" + x2 + " " + y2;
}

function twoRiversSVG(cap) {
  return svgOpen(cap, "#f3e7bd") +
    '<rect x="0" y="150" width="400" height="60" fill="#8ec9e8" opacity=".55"/>' +
    '<path d="' + riverPath(70, 30, 230, 150, 40) + '" fill="none" stroke="#5fb3e6" stroke-width="9" stroke-linecap="round"/>' +
    '<path d="' + riverPath(180, 30, 250, 150, -40) + '" fill="none" stroke="#5fb3e6" stroke-width="9" stroke-linecap="round"/>' +
    '<path d="M80 40Q110 90 150 120Q200 130 215 140M190 40Q200 90 232 130" fill="none" stroke="#2f7fc0" stroke-width="0"/>' +
    '<rect x="120" y="94" width="80" height="50" rx="10" fill="#8fb56a" opacity=".7"/>' +
    '<circle cx="190" cy="124" r="6" fill="#b5553a" stroke="' + INK + '" stroke-width="2"/><circle cx="150" cy="104" r="6" fill="#b5553a" stroke="' + INK + '" stroke-width="2"/>' +
    txt(102, 50, "Tigris", 14, "start") + txt(244, 60, "Euphrates", 14, "start") +
    txt(196, 142, "Ur", 14, "start") + txt(110, 100, "Uruk", 14, "end") +
    txt(330, 178, "Persian Gulf", 14, "middle") + txt(40, 150, "Desert", 14, "middle", ";fill:#6b4e1f") +
    txt(200, 205, "A simple sketch, not an exact map", 12) + svgTitle(cap);
}

function canalsSVG(dug, cap) {
  let o = svgOpen(cap, "#e9dcb4") + '<path d="M0 36Q100 20 200 40T400 36V60Q300 74 200 60T0 62Z" fill="#5fb3e6" stroke="' + INK + '" stroke-width="2"/>' + txt(60, 54, "River", 14, "middle", ";fill:#fbfbf4");
  [60, 150, 240, 330].forEach(function (x) {
    o += '<rect x="' + (x - 40) + '" y="90" width="80" height="90" fill="' + (dug ? "#8fb56a" : "#d9c28a") + '" stroke="' + INK + '" stroke-width="2"/>';
    if (dug) {
      for (let k = 0; k < 4; k++) o += '<path d="M' + (x - 30 + k * 20) + ' 170V120" stroke="#d8b23a" stroke-width="4"/><ellipse cx="' + (x - 30 + k * 20) + '" cy="116" rx="4" ry="8" fill="#d8b23a"/>';
    }
  });
  if (dug) {
    [105, 195, 285].forEach(function (x) { o += '<path d="M' + x + ' 62V190" stroke="#5fb3e6" stroke-width="10"/>'; });
    o += '<path d="M20 84H380" stroke="#5fb3e6" stroke-width="10"/><path d="M20 62V84" stroke="#5fb3e6" stroke-width="10"/>';
  }
  return o + txt(200, 204, dug ? "Canals carry water to the fields" : "Dry fields beside the river", 13) + svgTitle(cap);
}

function tabletSVG(stage, cap) {
  let o = svgOpen(cap, "#f6ecd0") + '<rect x="100" y="44" width="200" height="130" rx="22" fill="#c9774a" stroke="' + INK + '" stroke-width="3"/>';
  if (stage === "pictures") {
    o += '<circle cx="150" cy="86" r="14" fill="#f0b429" stroke="' + INK + '" stroke-width="2.5"/><path d="M150 64V58M150 108V114M128 86H122M172 86H178" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<path d="M210 76q10 -22 20 0q10 22 20 0" fill="none" stroke="' + INK + '" stroke-width="3"/>' +
      '<path d="M140 140q10 -16 20 0M180 130V152M196 130V152M212 130V152M228 130V152" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  } else {
    for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
      const x = 126 + c * 26, y = 70 + r * 26;
      o += '<path d="M' + x + " " + y + "l12 4l-12 4Z" + '" fill="' + INK + '"/><path d="M' + (x + 4) + " " + (y - 6) + "l4 14" + '" stroke="' + INK + '" stroke-width="2.5"/>';
    }
  }
  o += '<path d="M318 160L350 128" stroke="#6b8f3a" stroke-width="8" stroke-linecap="round"/><path d="M318 160l-6 6" stroke="' + INK + '" stroke-width="4"/>';
  return o + svgTitle(cap);
}

function zigguratSVG(cap, hi) {
  let o = svgOpen(cap, "#f5e7c8") + '<rect x="0" y="172" width="400" height="38" fill="#d9c28a"/>';
  [[260, 30], [200, 30], [140, 30]].forEach(function (w, k) {
    const y = 172 - (k + 1) * 30;
    o += '<rect x="' + (200 - w[0] / 2) + '" y="' + y + '" width="' + w[0] + '" height="30" fill="' + (hi === "brick" ? "#c9774a" : "#c8995a") + '" stroke="' + INK + '" stroke-width="2.5"/>';
  });
  o += '<rect x="170" y="52" width="60" height="28" fill="' + (hi === "temple" ? "#f0b429" : "#7aa6c9") + '" stroke="' + INK + '" stroke-width="2.5"/><path d="M164 52L200 34L236 52Z" fill="#5b7f9a" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<path d="M186 172L200 112L214 172Z" fill="#a67840" stroke="' + INK + '" stroke-width="2"/><path d="M190 150H210M192 130H208" stroke="' + INK + '" stroke-width="1.5" opacity=".5"/>' +
    '<circle cx="340" cy="52" r="14" fill="#f0b429" stroke="' + INK + '" stroke-width="2.5"/>';
  return o + svgTitle(cap);
}

function indusMapSVG(cap) {
  return svgOpen(cap, "#f3e7bd") + '<path d="M0 0H400V34Q300 50 200 30T0 34Z" fill="#c9c2b2" stroke="' + INK + '" stroke-width="2"/>' + txt(60, 24, "Mountains", 14, "middle") +
    '<path d="M250 36Q200 70 230 100T190 150T210 200" fill="none" stroke="#5fb3e6" stroke-width="10" stroke-linecap="round"/>' +
    '<rect x="150" y="76" width="200" height="110" rx="14" fill="#8fb56a" opacity=".45"/>' +
    '<circle cx="250" cy="84" r="6" fill="#b5553a" stroke="' + INK + '" stroke-width="2"/><circle cx="196" cy="158" r="6" fill="#b5553a" stroke="' + INK + '" stroke-width="2"/>' +
    txt(262, 88, "Harappa", 14, "start") + txt(208, 164, "Mohenjo-daro", 14, "start") + txt(244, 128, "Indus River", 14, "start", ";fill:#1d4f7c") +
    txt(60, 130, "Desert", 14, "middle", ";fill:#6b4e1f") + txt(200, 205, "A simple sketch, not an exact map", 12) + svgTitle(cap);
}

function indusCitySVG(mode, cap) {
  let o = svgOpen(cap, "#f3e7bd");
  const bricks = function (x, y, w, h) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#c8895a" stroke="' + INK + '" stroke-width="1.8"/>'; };
  if (mode === "tangled") {
    [[40, 50, 50, 30], [110, 40, 30, 50], [170, 60, 60, 26], [60, 110, 26, 50], [120, 120, 70, 24], [220, 100, 30, 56], [280, 50, 56, 36], [290, 120, 40, 40], [350, 70, 30, 40]].forEach(function (b) { o += bricks(b[0], b[1], b[2], b[3]); });
  } else {
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) o += bricks(26 + c * 62, 38 + r * 52, 44, 34);
    if (mode === "drains") {
      for (let r = 0; r < 3; r++) o += '<path d="M14 ' + (80 + r * 52) + 'H386" stroke="#2f7fc0" stroke-width="5"/>';
      o += '<path d="M386 80V176" stroke="#2f7fc0" stroke-width="5"/>';
    }
  }
  return o + svgTitle(cap);
}

function citadelSVG(hi) {
  const dim = function (k) { return hi && hi !== k ? ' opacity=".4"' : ""; };
  let o = svgOpen("Mohenjo-daro had a high citadel and a lower town", "#f3e7bd");
  o += '<g' + dim("citadel") + '><rect x="40" y="36" width="320" height="64" rx="6" fill="#d8c8a0" stroke="' + INK + '" stroke-width="2.5"/>' +
    '<rect x="60" y="50" width="70" height="34" fill="#5fb3e6" stroke="' + INK + '" stroke-width="2"/>' +
    '<rect x="150" y="50" width="70" height="34" fill="#e5c24a" stroke="' + INK + '" stroke-width="2"/>' +
    txt(95, 72, "Great Bath", 12) + txt(185, 72, "Granary", 12) + txt(200, 116, "Citadel, on a high mound", 14) + "</g>";
  o += '<g' + dim("lower") + '>';
  for (let c = 0; c < 8; c++) o += '<rect x="' + (28 + c * 44) + '" y="132" width="34" height="26" fill="#c8895a" stroke="' + INK + '" stroke-width="1.8"/>';
  o += txt(200, 184, "Lower town, where families lived", 14) + "</g>";
  return o + "</svg>";
}

function sealSVG(cap) {
  return svgOpen(cap, "#f3e7bd") + '<rect x="120" y="40" width="160" height="130" rx="14" fill="#d9d2bd" stroke="' + INK + '" stroke-width="3"/>' +
    '<path d="M150 140Q150 100 180 96Q196 80 214 96Q250 96 250 140M170 140V158M230 140V158M196 96L190 76M212 96L220 76" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M138 62h14M160 62h8M176 62v10M190 62h18M222 62h10M244 62v10M258 62h8" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
    txt(200, 198, "Signs nobody can read yet", 13) + svgTitle(cap);
}

function yellowRiverSVG(cap) {
  return svgOpen(cap, "#f3e7bd") + '<path d="M0 60Q80 20 150 70T260 90T400 60" fill="none" stroke="#d9a53a" stroke-width="12" stroke-linecap="round"/>' +
    '<path d="M0 60Q80 20 150 70T260 90T400 60" fill="none" stroke="#f3d27a" stroke-width="4" stroke-linecap="round"/>' +
    '<rect x="160" y="96" width="140" height="80" rx="14" fill="#8fb56a" opacity=".5"/>' +
    '<circle cx="250" cy="126" r="7" fill="#b5553a" stroke="' + INK + '" stroke-width="2"/>' + txt(262, 130, "Anyang", 14, "start") +
    txt(70, 100, "Yellow River", 14, "middle", ";fill:#7a5a10") + txt(200, 205, "A simple sketch, not an exact map", 12) + svgTitle(cap);
}

function oracleBoneSVG(stage, cap) {
  let o = svgOpen(cap, "#f6ecd0") + '<ellipse cx="200" cy="112" rx="110" ry="74" fill="#b8a46a" stroke="' + INK + '" stroke-width="3"/>' +
    '<path d="M200 40V184M130 112H270" stroke="' + INK + '" stroke-width="2" opacity=".4"/>';
  if (stage === "cracks") o += '<path d="M200 70L216 96L196 120L214 150" fill="none" stroke="' + INK + '" stroke-width="3"/><path d="M216 96L246 90M196 120L170 128" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  if (stage === "writing") {
    o += '<path d="M200 70L216 96L196 120L214 150" fill="none" stroke="' + INK + '" stroke-width="3"/>';
    [[140, 80], [140, 110], [140, 140], [256, 80], [256, 110], [256, 140]].forEach(function (p) {
      o += '<path d="M' + p[0] + " " + p[1] + "h20M" + (p[0] + 10) + " " + (p[1] - 8) + "v18M" + p[0] + " " + (p[1] + 8) + "h16" + '" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
    });
  }
  return o + svgTitle(cap);
}

function bronzeSVG(cap) {
  return svgOpen(cap, "#f6ecd0") + '<path d="M120 80H280L270 130Q200 156 130 130Z" fill="#9c8a3a" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M110 80H290" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/><path d="M130 66V82M270 66V82" stroke="' + INK + '" stroke-width="7"/>' +
    '<path d="M150 150V176M200 156V182M250 150V176" stroke="' + INK + '" stroke-width="10" stroke-linecap="round"/>' +
    '<path d="M150 104h100M160 118h80" stroke="#c9b86a" stroke-width="3" stroke-dasharray="6 4"/>' + svgTitle(cap);
}

function personRowSVG(cap, labels) {
  let o = svgOpen(cap, "#fbfbf4");
  labels.forEach(function (l, i) { o += personSVG(70 + i * 130, 110, 0) + txt(70 + i * 130, 160, l, 14); });
  return o + svgTitle(cap);
}
