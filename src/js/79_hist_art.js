// Pictures for the Early humans, Rome and Inca stops. All code-drawn sketches.

function ochre(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>'; }

function horseShape(x, y, s, col) {
  return '<g transform="translate(' + x + "," + y + ") scale(" + s + ')" fill="' + col + '"><path d="M0 20Q6 8 22 10L40 4L48 -8L54 4L48 12Q44 24 40 32L40 52H34L32 36H14L12 52H6L8 30Q0 28 0 20Z"/></g>';
}

function caveSVG(mode, cap) {
  let o = svgOpen(cap, "#3a3a44") + '<path d="M0 210V70Q60 20 200 24Q340 20 400 70V210Z" fill="#6b5f55" stroke="' + INK + '" stroke-width="2.5"/>';
  if (mode === "wall" || mode === "all") {
    o += horseShape(70, 96, 1.5, "#c8761f") + horseShape(190, 110, 1.2, "#1d2b3a") + horseShape(290, 100, 1.4, "#a8452f");
    o += '<path d="M150 150Q160 128 190 134L214 130" fill="none" stroke="#e8c26a" stroke-width="5" stroke-linecap="round"/>';
  }
  if (mode === "pigments") {
    [["Red", "#a8452f"], ["Yellow", "#e8c26a"], ["Black", "#1d2b3a"], ["Brown", "#7a5a3a"]].forEach(function (p, i) {
      o += '<circle cx="' + (70 + i * 86) + '" cy="110" r="26" fill="' + p[1] + '" stroke="#fbfbf4" stroke-width="3"/>' + txt(70 + i * 86, 164, p[0], 15, "middle", ";fill:#fbfbf4");
    });
    o += txt(200, 196, "Minerals ground into paint", 14, "middle", ";fill:#fbfbf4");
  }
  if (mode === "fire") {
    o += '<path d="M180 190Q170 164 190 150Q192 164 204 156Q214 176 210 190Z" fill="#e8742f" stroke="#fbfbf4" stroke-width="2"/><path d="M150 192H240" stroke="#fbfbf4" stroke-width="4"/>';
    o += personSVG(110, 120, 0) + personSVG(280, 120, 0);
  }
  return o + '<text class="svgt" x="200" y="22" text-anchor="middle" style="font-size:17px;fill:#fbfbf4">' + esc(cap) + "</text></svg>";
}

function toolsSVG(cap) {
  return svgOpen(cap, "#efe6d0") +
    '<path d="M60 150Q50 110 90 80Q130 60 150 100Q160 140 120 160Q80 172 60 150Z" fill="#9aa0a6" stroke="' + INK + '" stroke-width="2.5"/>' + txt(105, 190, "Hand axe", 14) +
    '<path d="M230 150L260 70L290 150Z" fill="#8a8f95" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/><path d="M260 150V190" stroke="#7a5a3a" stroke-width="6"/>' + txt(262, 200, "Flint spear tip", 14) +
    '<path d="M330 120H372" stroke="' + INK + '" stroke-width="3"/><path d="M336 110L376 130" stroke="#7a5a3a" stroke-width="5"/>' + svgTitle(cap);
}

function gapSVG(cap) {
  return svgOpen(cap, "#fbfbf4") +
    '<rect x="20" y="56" width="270" height="26" rx="6" fill="#c8432f" stroke="' + INK + '" stroke-width="2"/>' + txt(155, 74, "Non-bird dinosaurs", 14, "middle", ";fill:#fbfbf4") +
    '<rect x="372" y="132" width="8" height="26" fill="#2f5fd0" stroke="' + INK + '" stroke-width="2"/>' + txt(330, 150, "Humans", 14, "end") +
    '<path d="M290 69H372V132" fill="none" stroke="' + INK + '" stroke-width="2" stroke-dasharray="6 6"/>' +
    txt(300, 112, "over 65 million years", 14, "end") + txt(200, 198, "Not to scale", 13) + svgTitle(cap);
}

function romeStagesSVG(hi, cap) {
  const st = [["Kingdom", "753 to 509 BC"], ["Republic", "509 to 27 BC"], ["Empire", "27 BC to AD 476"]];
  let o = svgOpen(cap, "#fbfbf4");
  st.forEach(function (s, i) {
    const on = hi === "all" || hi === i;
    o += '<rect x="' + (14 + i * 130) + '" y="70" width="120" height="86" rx="10" fill="' + (on ? "#c8761f" : "#e4dfd0") + '" stroke="' + INK + '" stroke-width="2.5"/>' +
      txt(74 + i * 130, 108, s[0], 19, "middle", on ? ";fill:#fbfbf4" : "") + txt(74 + i * 130, 134, s[1], 13, "middle", on ? ";fill:#fbfbf4" : "");
  });
  return o + svgTitle(cap);
}

function italySVG(cap, rome) {
  return svgOpen(cap, "#bfe0f2") +
    '<path d="M150 30L210 26L236 70L214 112L252 150L276 190L252 196L214 168L186 124L168 80Z" fill="#8fbf6a" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<path d="M176 100Q198 116 224 128" fill="none" stroke="#5fb3e6" stroke-width="5"/>' +
    (rome ? '<circle cx="196" cy="116" r="7" fill="#c8432f" stroke="' + INK + '" stroke-width="2"/>' + txt(150, 122, "Rome", 16, "end") + txt(262, 140, "River Tiber", 13, "start") : "") +
    txt(60, 60, "Mediterranean Sea", 14, "start") + svgTitle(cap);
}

function empireSVG(cap) {
  return svgOpen(cap, "#bfe0f2") +
    '<path d="M70 36L120 26L150 50L190 40L230 60L270 56L330 90L340 140L300 150L220 142L160 150L90 130L70 90Z" fill="#d9a85a" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<circle cx="190" cy="82" r="6" fill="#c8432f" stroke="' + INK + '" stroke-width="2"/>' + txt(190, 74, "Rome", 14) +
    txt(92, 56, "Britain", 14, "start") + txt(310, 120, "Syria", 14, "end") + txt(218, 134, "Egypt", 14) +
    txt(200, 190, "Sketch of the empire about AD 200. Not exact.", 13) + svgTitle(cap);
}

function arcadeSVG(kind, cap) {
  let o = svgOpen(cap, "#efe6d0");
  const n = kind === "colosseum" ? 6 : 5;
  const w = kind === "colosseum" ? 54 : 62, y0 = kind === "colosseum" ? 60 : 78;
  for (let r = 0; r < (kind === "colosseum" ? 3 : 1); r++) {
    o += '<rect x="30" y="' + (y0 + r * 40) + '" width="' + (n * w) + '" height="40" fill="#d8c9a4" stroke="' + INK + '" stroke-width="2.5"/>';
    for (let i = 0; i < n; i++) o += '<path d="M' + (38 + i * w) + " " + (y0 + r * 40 + 40) + "V" + (y0 + r * 40 + 18) + "Q" + (38 + i * w + (w - 16) / 2) + " " + (y0 + r * 40 - 4) + " " + (38 + i * w + w - 16) + " " + (y0 + r * 40 + 18) + "V" + (y0 + r * 40 + 40) + 'Z" fill="#6b5f55"/>';
  }
  if (kind === "aqueduct") o += '<path d="M30 70H' + (30 + n * w) + '" stroke="#5fb3e6" stroke-width="8"/><rect x="30" y="64" width="' + (n * w) + '" height="14" fill="#c9bb94" stroke="' + INK + '" stroke-width="2"/>' + txt(190, 52, "Water flows along the top", 14);
  return o + svgTitle(cap);
}

function roadSVG(cap) {
  return svgOpen(cap, "#efe6d0") +
    '<rect x="30" y="70" width="340" height="24" fill="#b9b2a2" stroke="' + INK + '" stroke-width="2.5"/><rect x="30" y="94" width="340" height="24" fill="#a39a88" stroke="' + INK + '" stroke-width="2.5"/><rect x="30" y="118" width="340" height="24" fill="#8b8372" stroke="' + INK + '" stroke-width="2.5"/><rect x="30" y="142" width="340" height="30" fill="#7a5a3a" stroke="' + INK + '" stroke-width="2.5"/>' +
    txt(200, 87, "Paving stones", 14) + txt(200, 111, "Gravel", 14, "middle", ";fill:#fbfbf4") + txt(200, 135, "Packed stone", 14, "middle", ";fill:#fbfbf4") + txt(200, 162, "Earth", 14, "middle", ";fill:#fbfbf4") + svgTitle(cap);
}

function wallSVG(cap) {
  let o = svgOpen(cap, "#cfe6c4") + '<path d="M0 150Q100 120 200 140T400 120V210H0Z" fill="#8fbf6a" stroke="' + INK + '" stroke-width="2.5"/>';
  o += '<path d="M0 118Q100 90 200 108T400 90V130Q300 150 200 128T0 138Z" fill="#b9b2a2" stroke="' + INK + '" stroke-width="2.5"/>';
  for (let i = 0; i < 6; i++) o += '<rect x="' + (30 + i * 62) + '" y="' + (96 + (i % 2) * 8 - i * 3) + '" width="16" height="16" fill="#a39a88" stroke="' + INK + '" stroke-width="2"/>';
  return o + txt(60, 190, "Hadrian's Wall, AD 122", 15, "start") + svgTitle(cap);
}

function incaMapSVG(cap) {
  return svgOpen(cap, "#bfe0f2") +
    '<path d="M250 20L300 30L318 74L300 120L270 150L258 190L238 196L240 140L224 92L236 50Z" fill="#8fbf6a" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<path d="M246 40L272 70L262 110L250 150L246 188L236 196L238 140L226 92L236 52Z" fill="#a39a88"/>' +
    '<circle cx="262" cy="128" r="6" fill="#c8432f" stroke="' + INK + '" stroke-width="2"/>' + txt(250, 132, "Cusco", 14, "end") +
    '<circle cx="252" cy="52" r="5" fill="#1d2b3a"/>' + txt(244, 48, "Quito", 13, "end") + '<circle cx="241" cy="176" r="5" fill="#1d2b3a"/>' + txt(234, 180, "Santiago", 13, "end") +
    txt(160, 120, "Pacific Ocean", 14) + txt(360, 100, "Andes", 14, "end", ";fill:#6b5f55") + svgTitle(cap);
}

function terraceSVG(cap) {
  let o = svgOpen(cap, "#cfe6f2") + '<path d="M0 210V170L60 150L100 120L150 100L200 76L260 54L320 36L400 30V210Z" fill="#8b8372" stroke="' + INK + '" stroke-width="2.5"/>';
  [[60, 150, 90], [100, 120, 120], [150, 100, 150], [200, 76, 190], [260, 54, 240]].forEach(function (t, i) {
    o += '<path d="M' + (t[0] - 40) + " " + (t[1] + 14) + "H" + (t[0] + 70) + '" stroke="#8fbf6a" stroke-width="12"/>';
  });
  return o + txt(300, 190, "Steps for farming", 15) + svgTitle(cap);
}

function quipuSVG(cap) {
  let o = svgOpen(cap, "#efe6d0") + '<path d="M40 60H360" stroke="#7a5a3a" stroke-width="6" stroke-linecap="round"/>';
  const cols = ["#c8432f", "#2f5fd0", "#e8c26a", "#fbfbf4", "#17856b", "#c8432f", "#2f5fd0", "#e8c26a"];
  for (let i = 0; i < 8; i++) {
    const x = 60 + i * 40, len = 70 + ((i * 37) % 60);
    o += '<path d="M' + x + " 60V" + (60 + len) + '" stroke="' + cols[i] + '" stroke-width="4"/>';
    for (let k = 0; k < 1 + (i % 3); k++) o += '<circle cx="' + x + '" cy="' + (84 + k * 22) + '" r="6" fill="' + cols[i] + '" stroke="' + INK + '" stroke-width="2"/>';
  }
  return o + txt(200, 200, "Knots and colours carry numbers", 14) + svgTitle(cap);
}
