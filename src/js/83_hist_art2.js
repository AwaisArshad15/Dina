// Pictures for Greece, the Aztecs and deep time. All code-drawn sketches.

function columnsSVG(x, y, n, w, h, fill) {
  let o = "";
  for (let i = 0; i < n; i++) o += '<rect x="' + (x + i * w * 1.5) + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="2"/>';
  return o;
}

function greeceMapSVG(cap, hi) {
  const pts = { Athens: [250, 130], Sparta: [196, 164], Olympia: [150, 134], Marathon: [270, 112], Thermopylae: [212, 84] };
  let o = svgOpen(cap, "#bfe0f2") +
    '<path d="M150 40L230 36L270 70L252 96L286 124L262 158L232 150L222 188L196 196L176 170L154 154L140 110Z" fill="#e8dcc4" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<ellipse cx="320" cy="170" rx="20" ry="8" fill="#e8dcc4" stroke="' + INK + '" stroke-width="2"/><ellipse cx="300" cy="140" rx="8" ry="5" fill="#e8dcc4" stroke="' + INK + '" stroke-width="2"/>';
  Object.keys(pts).forEach(function (k) {
    const on = !hi || hi === k || hi === "all";
    o += '<circle cx="' + pts[k][0] + '" cy="' + pts[k][1] + '" r="' + (on ? 6 : 4) + '" fill="' + (on ? "#c8432f" : "#1d2b3a") + '" stroke="' + INK + '" stroke-width="2"/>';
    if (on) o += txt(pts[k][0] + (k === "Sparta" || k === "Olympia" ? -10 : 10), pts[k][1] + 4, k, 13, k === "Sparta" || k === "Olympia" ? "end" : "start");
  });
  return o + txt(66, 122, "Ionian Sea", 13, "middle", ";fill:#2f5fd0") + txt(344, 92, "Aegean Sea", 13, "middle", ";fill:#2f5fd0") + svgTitle(cap);
}

function templeSVG(cap, mode) {
  let o = svgOpen(cap, mode === "night" ? "#2a3550" : "#cfe6f2") + '<rect x="0" y="176" width="400" height="34" fill="#a39a88"/>' +
    '<path d="M70 78L200 40L330 78Z" fill="#efe5cf" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<rect x="76" y="78" width="248" height="10" fill="#e8dcc4" stroke="' + INK + '" stroke-width="2"/>' +
    columnsSVG(84, 88, 8, 16, 78, "#efe5cf") + '<rect x="72" y="166" width="256" height="10" fill="#d8c9a8" stroke="' + INK + '" stroke-width="2"/>';
  if (mode === "orders") o += txt(200, 198, "Columns hold the roof up", 14);
  return o + svgTitle(cap);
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

function assemblySVG(cap, mode) {
  let o = svgOpen(cap, "#f6ecd0") + '<path d="M30 180Q200 90 370 180Z" fill="#d8c9a8" stroke="' + INK + '" stroke-width="2.5"/>';
  for (let i = 0; i < 9; i++) o += personSVG(70 + i * 32, 150 - (i % 3) * 14, 0);
  if (mode === "vote") o += '<rect x="150" y="30" width="100" height="26" rx="8" fill="#fbfbf4" stroke="#17856b" stroke-width="3"/>' + txt(200, 48, "Hands up!", 15);
  if (mode === "who") o += txt(200, 202, "Male citizens over twenty could vote", 14);
  return o + svgTitle(cap);
}

function persianSVG(cap, hi) {
  const b = { Marathon: [262, 120, "490 BC"], Thermopylae: [208, 84, "480 BC"], Salamis: [244, 142, "480 BC"] };
  let o = svgOpen(cap, "#bfe0f2") + '<path d="M130 36L230 32L262 70L246 100L282 130L258 164L226 156L204 192L172 164L150 150L136 104Z" fill="#e8dcc4" stroke="' + INK + '" stroke-width="2.5"/>' +
    '<path d="M394 90H320" stroke="#a8452f" stroke-width="5" stroke-linecap="round"/><path d="M324 80L308 90L324 100" fill="none" stroke="#a8452f" stroke-width="5"/>' + txt(358, 78, "Persia", 14, "middle", ";fill:#a8452f");
  Object.keys(b).forEach(function (k) {
    const on = !hi || hi === k;
    o += '<circle cx="' + b[k][0] + '" cy="' + b[k][1] + '" r="' + (on ? 7 : 4) + '" fill="' + (on ? "#c8432f" : "#1d2b3a") + '" stroke="' + INK + '" stroke-width="2"/>';
    if (on) o += txt(b[k][0] - 12, b[k][1] + 5, k + " " + b[k][2], 12, "end");
  });
  return o + svgTitle(cap);
}

function lakeCitySVG(cap, mode) {
  let o = svgOpen(cap, "#bfe0f2") + '<ellipse cx="200" cy="130" rx="170" ry="62" fill="#7cc2e0" stroke="' + INK + '" stroke-width="2.5"/>' +
    '<rect x="140" y="104" width="120" height="50" rx="6" fill="#d8c9a4" stroke="' + INK + '" stroke-width="2.5"/>' +
    '<path d="M200 104V150M140 128H260" stroke="#7cc2e0" stroke-width="5"/>' +
    '<path d="M168 104L180 80L192 104Z" fill="#c8761f" stroke="' + INK + '" stroke-width="2"/><path d="M212 104L224 74L236 104Z" fill="#a8452f" stroke="' + INK + '" stroke-width="2"/>';
  if (mode === "chinampa" || mode === "all") for (let i = 0; i < 5; i++) o += '<rect x="' + (46 + i * 22) + '" y="' + (150 + (i % 2) * 14) + '" width="18" height="9" fill="#8fbf6a" stroke="' + INK + '" stroke-width="1.5"/><rect x="' + (284 + i * 20) + '" y="' + (146 + (i % 2) * 14) + '" width="18" height="9" fill="#8fbf6a" stroke="' + INK + '" stroke-width="1.5"/>';
  return o + txt(200, 205, mode === "chinampa" ? "Raised fields on the lake" : "Tenochtitlan on Lake Texcoco", 13) + svgTitle(cap);
}

function allianceSVG(cap) {
  return svgOpen(cap, "#f6ecd0") +
    '<path d="M200 56L110 160H290Z" fill="#e8c26a" opacity="0.4" stroke="' + INK + '" stroke-width="3"/>' +
    [[200, 56, "Tenochtitlan"], [110, 160, "Texcoco"], [290, 160, "Tlacopan"]].map(function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="14" fill="#c8432f" stroke="' + INK + '" stroke-width="2.5"/>' + txt(c[0], c[1] + (c[1] < 100 ? -22 : 34), c[2], 15); }).join("") +
    txt(200, 128, "Triple Alliance", 16) + svgTitle(cap);
}

function mesoMapSVG(cap) {
  return svgOpen(cap, "#bfe0f2") +
    '<path d="M60 70L170 52L250 76L300 122L330 150L308 170L270 150L236 128L200 150L150 130L96 112Z" fill="#8fbf6a" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<circle cx="190" cy="104" r="7" fill="#c8432f" stroke="' + INK + '" stroke-width="2"/>' + txt(190, 90, "Tenochtitlan", 14) +
    txt(120, 150, "Pacific Ocean", 13, "middle", ";fill:#2f5fd0") + txt(330, 90, "Gulf of Mexico", 13, "middle", ";fill:#2f5fd0") + svgTitle(cap);
}

function codexSVG(cap) {
  return svgOpen(cap, "#efe6d0") +
    '<rect x="70" y="40" width="260" height="130" rx="6" fill="#fbfbf4" stroke="' + INK + '" stroke-width="3"/><path d="M200 40V170" stroke="' + INK + '" stroke-width="3"/>' +
    '<circle cx="136" cy="90" r="18" fill="#c8761f" stroke="' + INK + '" stroke-width="2.5"/><path d="M110 138H160M118 124H152" stroke="#17856b" stroke-width="6"/>' +
    '<rect x="232" y="76" width="64" height="30" rx="4" fill="#2f5fd0" stroke="' + INK + '" stroke-width="2.5"/><path d="M232 130H296" stroke="#a8452f" stroke-width="6"/>' +
    txt(200, 196, "A codex: a painted book", 14) + svgTitle(cap);
}

function deepBarSVG(cap, mark) {
    let o = svgOpen(cap, "#f6ecd0") + '<rect x="20" y="86" width="360" height="30" rx="6" fill="#d8c9a4" stroke="' + INK + '" stroke-width="2.5"/>' +
    '<rect x="330" y="86" width="40" height="30" fill="#17856b" opacity="0.8"/><rect x="376" y="86" width="4" height="30" fill="#c8432f"/>';
  o += txt(20, 76, "Earth forms", 13, "start") + txt(350, 76, "Dinosaurs", 13, "middle");
  o += txt(20, 140, "4.6 billion years ago", 13, "start") + txt(372, 140, "245 to 66 million years ago", 12, "end") + txt(380, 164, "Humans: 300,000 years", 12, "end", ";fill:#c8432f");
  if (mark) o += txt(200, 198, mark, 13);
  return o + svgTitle(cap);
}

function layersSVG(cap, mode) {
  const cols = ["#d8c9a4", "#c9b48a", "#b39b72", "#9c8560", "#7d6a4a"];
  let o = svgOpen(cap, "#cfe6f2");
  cols.forEach(function (c, i) { o += '<rect x="40" y="' + (44 + i * 28) + '" width="320" height="28" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>'; });
  if (mode === "fossil" || mode === "all") o += '<path d="M120 154Q150 140 190 154Q150 168 120 154ZM190 154L212 144V164Z" fill="#fbfbf4" stroke="' + INK + '" stroke-width="2"/>' + '<circle cx="290" cy="100" r="10" fill="#fbfbf4" stroke="' + INK + '" stroke-width="2"/>';
  if (mode === "age" || mode === "all") o += txt(380, 62, "Newer", 13, "end", ";fill:#1d2b3a") + txt(380, 180, "Older", 13, "end", ";fill:#fbfbf4");
  return o + svgTitle(cap);
}

function periodsSVG(cap, hi) {
  let o = svgOpen(cap, "#f6ecd0");
  [["Triassic", "252 to 201", "#8fbf6a"], ["Jurassic", "201 to 145", "#17856b"], ["Cretaceous", "145 to 66", "#2f5fd0"]].forEach(function (p, i) {
    const on = !hi || hi === p[0];
    o += '<rect x="' + (24 + i * 124) + '" y="56" width="112" height="110" rx="10" fill="' + p[2] + '" opacity="' + (on ? 0.9 : 0.3) + '" stroke="' + INK + '" stroke-width="2.5"/>' +
      txt(80 + i * 124, 96, p[0], 17, "middle", ";fill:#fbfbf4") + txt(80 + i * 124, 126, p[1], 15, "middle", ";fill:#fbfbf4") + txt(80 + i * 124, 148, "million years ago", 11, "middle", ";fill:#fbfbf4");
  });
  return o + txt(200, 194, "The Mesozoic Era", 14) + svgTitle(cap);
}

function coastSVG(cap) {
  return svgOpen(cap, "#cfe6f2") +
    '<path d="M0 210V120L60 100L120 70L180 66L220 90L220 210Z" fill="#d8c9a4" stroke="' + INK + '" stroke-width="2.5"/><path d="M60 102V210M120 72V210M180 68V210" stroke="#9c8560" stroke-width="3"/>' +
    '<path d="M220 150Q260 140 300 150T400 150V210H220Z" fill="#7cc2e0" stroke="' + INK + '" stroke-width="2.5"/>' + txt(300, 190, "English Channel", 13) + txt(100, 190, "Cliffs of layered rock", 13) + svgTitle(cap);
}
