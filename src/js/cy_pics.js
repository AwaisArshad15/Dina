// Build 66 picture upgrades. Later files override same-named picture functions from earlier files (function hoisting in one scope),
// and pxPatchAll() (called from cz_pics_apply.js) swaps pictures that used plain text cards. All art is code-drawn and original.
// Prefix px.

function pxSeq(i, n, inner, rise) { return '<g data-seq="' + i + "/" + n + '" data-rise="' + (rise || 8) + '" data-ms="560">' + inner + "</g>"; }
function pxLabel(x, y, text, size) {
  const w = text.length * (size ? size * 0.55 : 6.6) + 14;
  return '<rect x="' + (x - w / 2) + '" y="' + (y - 13) + '" width="' + w + '" height="18" rx="9" fill="#fbfbf4" opacity="0.93" stroke="' + INK + '" stroke-width="1.2"/><text class="svgt" x="' + x + '" y="' + (y) + '" text-anchor="middle" style="font-size:' + (size || 12) + 'px">' + esc(text) + "</text>";
}

// ---- Vikings: the street at Coppergate (replaces vkTownSVG). n: 0 street, 1 adds a name plank.
function vkTownSVG(cap, n) {
  let s = tpBg(cap, "#dfe8ec", "#b5c88a") + kHills(120, 5, 6, "#a9c48a") + '<path d="M0 150H400V210H0Z" fill="#9b7a48"/><path d="M0 150Q100 144 200 150T400 148" stroke="#6b4f2a" stroke-width="2" fill="none"/>';
  function house(x, w) {
    let h = '<rect x="' + x + '" y="108" width="' + w + '" height="42" fill="#c9a06a" stroke="' + INK + '" stroke-width="2"/>';
    for (let i = 1; i < 8; i++) h += '<path d="M' + (x + (w * i) / 8) + ' 108V150" stroke="#8a6a3a" stroke-width="1.2" opacity=".6"/>';
    h += '<path d="M' + (x - 7) + " 109L" + (x + w / 2) + " 72L" + (x + w + 7) + ' 109Z" fill="#b99552" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>';
    h += '<path d="M' + (x + 6) + " 105L" + (x + w / 2) + " 78M" + (x + 18) + " 106L" + (x + w / 2 + 6) + " 81" + '" stroke="#8a6f35" stroke-width="1.2" opacity=".7"/>';
    h += '<rect x="' + (x + w / 2 - 7) + '" y="126" width="14" height="24" fill="#6b4a2f" stroke="' + INK + '" stroke-width="1.6"/>';
    return h;
  }
  s += pxSeq(0, 4, house(22, 76) + house(112, 76) + '<path d="M150 70Q144 58 152 46Q160 36 154 24" stroke="#cfd6dc" stroke-width="6" fill="none" stroke-linecap="round" class="kshim"/>');
  // workshop with an open front, an anvil and a smith
  let w = '<rect x="206" y="112" width="76" height="38" fill="#4a3a2a" stroke="' + INK + '" stroke-width="2"/><path d="M200 113L244 80L288 113Z" fill="#b99552" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M206 112V150M282 112V150" stroke="#6b4a2f" stroke-width="5"/>' + '<path d="M232 150V140H250V150M228 140H254L250 134H232Z" fill="#6e7680" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/>' + kFlame(266, 150, 0.7);
  w += kFigure(222, 152, 0.38, { robe: "#8a6a3a", trim: "#5a3f28", pose: "up", hat: "cap", hatCol: "#6b4a2f" });
  s += pxSeq(1, 4, w);
  // animal pen
  let p = '<path d="M300 150V132M322 150V132M344 150V132M366 150V132M388 150V132" stroke="#6b4a2f" stroke-width="3"/><path d="M298 136H390M298 146H390" stroke="#6b4a2f" stroke-width="2.4"/>' +
    '<ellipse cx="326" cy="146" rx="15" ry="9" fill="#e8b0a4" stroke="' + INK + '" stroke-width="1.6"/><circle cx="313" cy="143" r="5.5" fill="#e8b0a4" stroke="' + INK + '" stroke-width="1.5"/><path d="M316 140L319 136L321 141Z" fill="#d9958a" stroke="' + INK + '" stroke-width="1"/><circle cx="310" cy="144" r="1.6" fill="' + INK + '"/>' +
    '<ellipse cx="364" cy="144" rx="13" ry="8" fill="#f3efe4" stroke="' + INK + '" stroke-width="1.6"/><circle cx="377" cy="141" r="5" fill="#d8cdb4" stroke="' + INK + '" stroke-width="1.5"/>';
  s += pxSeq(2, 4, p);
  let f = kFigure(150, 196, 0.42, { walk: 60, hat: "cap", robe: "#6aa0c8", trim: "#2f5fd0" }) + kFigure(320, 198, 0.4, { dir: -1, walk: 40, robe: "#c88a4a", trim: "#8a4a2a", item: "basket" });
  s += pxSeq(3, 4, f, 6);
  if (n >= 1) s += '<g data-seq="3/4" data-rise="6" data-ms="520"><rect x="130" y="176" width="140" height="22" rx="4" fill="#7a5a2c" stroke="' + INK + '" stroke-width="1.8"/><text class="svgt" x="200" y="192" text-anchor="middle" style="font-size:13px;fill:#fbfbf4">Coppergate, York</text></g>';
  return s + kCap(cap);
}

// ---- Vikings: the dig as a trench cutaway
function pxDigSVG(cap) {
  let s = tpBg(cap, "#dfe8ec", "#b5c88a") + kHills(70, 4, 8, "#a9c48a") + '<rect x="0" y="62" width="400" height="148" fill="#9bb87a"/>';
  s += '<rect x="40" y="66" width="320" height="128" fill="#7a6a4a" stroke="' + INK + '" stroke-width="2.4"/>';
  const L = [["#8a7a58", 66, 24], ["#6a5a3c", 90, 30], ["#4f4230", 120, 34], ["#3e342a", 154, 40]];
  L.forEach(function (l) { s += '<rect x="42" y="' + l[1] + '" width="316" height="' + l[2] + '" fill="' + l[0] + '"/><path d="M42 ' + (l[1] + l[2]) + 'H358" stroke="#1d2b3a" stroke-width="0.8" opacity=".35"/>'; });
  s += pxSeq(0, 4, '<path d="M60 112V190M92 108V190M124 110V190" stroke="#b08a5a" stroke-width="7" stroke-linecap="round"/><path d="M58 150H128" stroke="#9c7a4a" stroke-width="5"/>', 6);
  s += pxSeq(1, 4, '<path d="M190 170Q200 158 216 162L224 172Q214 178 190 176Z" fill="#8a5a33" stroke="' + INK + '" stroke-width="1.6"/><path d="M270 176Q290 168 312 176Q290 182 270 176Z" fill="#e8dfc8" stroke="' + INK + '" stroke-width="1.5"/><path d="M286 172H296M298 172H306" stroke="' + INK + '" stroke-width="1"/>', 6);
  s += pxSeq(2, 4, kFigure(334, 64, 0.42, { robe: "#6aa0c8", trim: "#2f5fd0", pose: "hold", hat: "cap" }) + '<path d="M312 62H356" stroke="#6b4a2f" stroke-width="3"/>', 6);
  s += pxSeq(3, 4, pxLabel(250, 112, "Layers of soil", 12) + pxLabel(92, 176, "Wooden posts", 12) + pxLabel(250, 148, "Shoe and bone skate", 12) + pxLabel(200, 56, "Coppergate, York  1976 to 1981", 12), 4);
  return s + kCap(cap);
}

// ---- Greece: the builders
function pxBuildersSVG(cap) {
  const cg = kid(), hg = kid();
  let s = kScene(cap, "#8ec9e8", "#f7e3b8") + kDefs(kGrad(cg, [[0, "#d8ccb0"], [0.5, "#fff8e6"], [1, "#c9b995"]], true) + kGrad(hg, [[0, "#cdb98a"], [1, "#a38f62"]])) + kSun(352, 48, 11) + kCloud(90, 52, 1, 0.8);
  s += '<path d="M0 156Q80 138 160 144T400 140V210H0Z" fill="url(#' + hg + ')"/><rect x="118" y="118" width="190" height="12" fill="#efe5cf" stroke="#7a6a4a" stroke-width="1.2"/><rect x="126" y="130" width="174" height="10" fill="#e4d8b8" stroke="#7a6a4a" stroke-width="1.2"/>';
  let cols = "";
  for (let i = 0; i < 6; i++) cols += kColumn(136 + i * 28, 66, 13, 52, cg);
  s += pxSeq(0, 4, cols + '<path d="M128 62H300L214 40Z" fill="#efe5cf" stroke="#7a6a4a" stroke-width="1.4" stroke-linejoin="round"/>', 10);
  // derrick lifting a column drum
  s += pxSeq(1, 4, '<path d="M64 140V70L100 96M64 70L36 140" stroke="#6b4a2f" stroke-width="4" fill="none"/><path d="M64 70H132" stroke="#6b4a2f" stroke-width="4"/><path d="M118 70V98" stroke="#3a2c1e" stroke-width="1.6"/><rect x="106" y="98" width="26" height="18" rx="3" fill="#efe5cf" stroke="#7a6a4a" stroke-width="1.4"/>', 6);
  s += pxSeq(2, 4, kFigure(88, 158, 0.4, { robe: "#f2ead6", trim: "#2f5fd0", pose: "hold" }) + kFigure(114, 160, 0.4, { robe: "#e8dfc8", trim: "#2f5fd0", dir: -1 }) + pxLabel(100, 182, "Ictinus and Callicrates", 11) + '<text class="svgt" x="100" y="198" text-anchor="middle" style="font-size:11px">architects</text>', 6);
  s += pxSeq(3, 4, '<rect x="318" y="140" width="40" height="22" fill="#efe5cf" stroke="#7a6a4a" stroke-width="1.4"/>' + kFigure(336, 168, 0.4, { robe: "#d8b8a4", trim: "#8a4a9e", pose: "up" }) + pxLabel(336, 186, "Phidias", 11) + '<text class="svgt" x="336" y="200" text-anchor="middle" style="font-size:11px">sculptor</text>', 6);
  return s + kCap(cap);
}

// ---- Normans: the embroidery strip. n = 0 draws three panels; later n keep the older pictures.
function nmTapestryBase(cap, n) {
  let s = tpBg(cap, "#f3ecd8", "#faf4e4");
  s += '<rect x="16" y="58" width="368" height="112" rx="6" fill="#efe3c0" stroke="' + INK + '" stroke-width="2.4"/>';
  s += '<path d="M24 66H376M24 162H376" stroke="#a8553a" stroke-width="2.2" stroke-dasharray="6 4"/>';
  s += '<g data-seq="0/3" data-rise="8" data-ms="560"><path d="M36 128Q76 150 116 128L108 116Q76 132 44 116Z" fill="#a8553a" stroke="' + INK + '" stroke-width="2"/><path d="M76 118V82L104 102Z" fill="#5a7a4a" stroke="' + INK + '" stroke-width="2"/><path d="M76 118V80" stroke="' + INK + '" stroke-width="2"/></g>';
  if (n >= 1) s += '<g data-seq="1/3" data-rise="8" data-ms="560"><path d="M190 100Q166 118 140 138" fill="none" stroke="#d9a21f" stroke-width="7" stroke-linecap="round"/><circle cx="196" cy="96" r="9" fill="#f0b429" stroke="' + INK + '" stroke-width="2"/></g>';
  if (n >= 2) s += '<g data-seq="2/3" data-rise="8" data-ms="560"><path d="M270 82V150M330 82V150" stroke="' + INK + '" stroke-width="2.4"/><circle cx="270" cy="122" r="16" fill="#2f5fd0" stroke="' + INK + '" stroke-width="2"/><circle cx="330" cy="122" r="16" fill="#c8432f" stroke="' + INK + '" stroke-width="2"/></g>';
  s += '<text class="svgt" x="200" y="190" text-anchor="middle" style="font-size:11px">Wool thread stitched onto linen</text>';
  return s + kCap(cap);
}

function nmTapestrySVG(cap, n) {
  if (n >= 1) return nmTapestryBase(cap, n);
  let s = tpBg(cap, "#f3ecd8", "#faf4e4");
  s += '<rect x="12" y="52" width="376" height="122" rx="6" fill="#efe3c0" stroke="' + INK + '" stroke-width="2.4"/><path d="M20 60H380M20 166H380" stroke="#a8553a" stroke-width="2.2" stroke-dasharray="6 4"/>';
  s += '<path d="M20 74q8 -5 16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0" stroke="#8a4a9e" stroke-width="1.6" fill="none" opacity=".5"/>';
  // panel 1: a ship
  s += pxSeq(0, 3, '<path d="M26 138Q66 158 106 138L98 124Q66 138 34 124Z" fill="#a8553a" stroke="' + INK + '" stroke-width="2"/><path d="M66 126V86L98 108Z" fill="#5a7a4a" stroke="' + INK + '" stroke-width="2"/><path d="M30 148q8 -4 16 0t16 0t16 0t16 0" stroke="#2f5fd0" stroke-width="2" fill="none"/>');
  // panel 2: a horse and rider
  s += pxSeq(1, 3, '<path d="M150 140L156 112Q170 100 188 106L204 100L210 112L198 120L196 140M164 140V122M182 140V122" stroke="' + INK + '" stroke-width="2" fill="#8a5a33" stroke-linejoin="round"/><circle cx="176" cy="92" r="8" fill="#d8a878" stroke="' + INK + '" stroke-width="2"/><path d="M176 100V116M176 108L196 98" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/><path d="M196 98L200 74" stroke="#7a5a3a" stroke-width="2.4"/>');
  // panel 3: a shield wall
  s += pxSeq(2, 3, '<g>' + [0, 1, 2].map(function (i) { const x = 262 + i * 36; return '<circle cx="' + x + '" cy="104" r="7" fill="#d8a878" stroke="' + INK + '" stroke-width="1.8"/><path d="M' + x + " 111V132" + '" stroke="' + INK + '" stroke-width="3"/><path d="M' + (x - 10) + " 118Q" + x + " 140 " + (x + 10) + ' 118Z" fill="#2f5fd0" stroke="' + INK + '" stroke-width="1.8"/>'; }).join("") + "</g>");
  s += '<text class="svgt" x="200" y="190" text-anchor="middle" style="font-size:11px">Wool thread stitched onto linen</text>';
  return s + kCap(cap);
}

// ---- Normans: how long the strip is (replaces a single-bar chart)
function pxStripLengthSVG(cap) {
  let s = tpBg(cap, "#f3ecd8", "#faf4e4");
  s += '<rect x="30" y="96" width="340" height="30" rx="3" fill="#efe3c0" stroke="' + INK + '" stroke-width="2.2"/><path d="M34 102H366M34 120H366" stroke="#a8553a" stroke-width="1.6" stroke-dasharray="5 3"/>';
  [0, 1, 2, 3, 4, 5, 6, 7].forEach(function (i) { s += '<circle cx="' + (58 + i * 42) + '" cy="111" r="5" fill="' + ["#5a7a4a", "#2f5fd0", "#a8553a", "#d9a21f"][i % 4] + '" stroke="' + INK + '" stroke-width="1.2"/>'; });
  s += '<ellipse cx="30" cy="111" rx="6" ry="17" fill="#d9c79a" stroke="' + INK + '" stroke-width="2"/><ellipse cx="370" cy="111" rx="6" ry="17" fill="#d9c79a" stroke="' + INK + '" stroke-width="2"/>';
  s += '<g data-seq="0/2" data-rise="6" data-ms="520"><path d="M30 74H370M30 68V80M370 68V80" stroke="' + INK + '" stroke-width="2" fill="none"/>' + pxLabel(200, 62, "nearly 70 metres long", 14) + "</g>";
  s += '<g data-seq="1/2" data-rise="6" data-ms="520"><path d="M384 96V126M378 96H390M378 126H390" stroke="' + INK + '" stroke-width="2" fill="none"/>' + pxLabel(300, 152, "about 50 cm high", 13) + '<text class="svgt" x="392" y="204" text-anchor="end" style="font-size:10px">Not to scale</text></g>';
  return s + kCap(cap);
}

// ---- Victorians: Rocket (replaces vcRocketSVG). n: 0 engine, 1 cutaway boiler, 2 adds the tender.
function vcRocketSVG(cap, n) {
  let s = tpBg(cap, "#e5ecef", "#b9c58e") + kHills(130, 4, 5, "#a9bd82");
  s += '<path d="M10 168H390" stroke="' + INK + '" stroke-width="3"/><path d="M10 176H390" stroke="#8a8f98" stroke-width="2"/><path d="M30 168V178M70 168V178M110 168V178M150 168V178M190 168V178M230 168V178M270 168V178M310 168V178M350 168V178" stroke="#6b4a2f" stroke-width="3"/>';
  let t = "";
  if (n >= 1) {
    t += '<rect x="96" y="108" width="132" height="36" rx="6" fill="#bfe0f0" stroke="' + INK + '" stroke-width="2.4"/>';
    for (let i = 0; i < 4; i++) t += '<path d="M222 ' + (116 + i * 8) + "H104" + '" stroke="#1d2b3a" stroke-width="3"/><path d="M180 ' + (116 + i * 8) + "H150" + '" stroke="#e8662a" stroke-width="2.4" stroke-dasharray="4 3" class="kshim"/>';
    t += '<rect x="228" y="98" width="38" height="46" rx="4" fill="#c8432f" stroke="' + INK + '" stroke-width="2.4"/>' + kFlame(246, 142, 0.8);
  } else {
    t += '<rect x="96" y="108" width="132" height="36" rx="18" fill="#e8c23a" stroke="' + INK + '" stroke-width="2.4"/><path d="M110 112Q160 106 216 112" stroke="#fff3b0" stroke-width="3" fill="none" opacity=".8"/><rect x="228" y="98" width="38" height="46" rx="4" fill="#c8432f" stroke="' + INK + '" stroke-width="2.4"/>';
  }
  t += '<path d="M100 108L96 74H116L112 108Z" fill="#1d2b3a"/><rect x="92" y="70" width="28" height="7" rx="2" fill="#1d2b3a"/>';
  t += '<circle cx="128" cy="154" r="18" fill="#fbfbf4" stroke="' + INK + '" stroke-width="2.4"/><circle cx="128" cy="154" r="3" fill="' + INK + '"/><path d="M128 136V172M110 154H146" stroke="' + INK + '" stroke-width="1.2"/>';
  t += '<circle cx="236" cy="158" r="10" fill="#fbfbf4" stroke="' + INK + '" stroke-width="2.4"/><circle cx="260" cy="158" r="10" fill="#fbfbf4" stroke="' + INK + '" stroke-width="2.4"/><path d="M128 154L236 158" stroke="' + INK + '" stroke-width="2"/>';
  t += kFigure(256, 100, 0.34, { robe: "#5a6a7a", trim: "#1d2b3a", hat: "cap", hatCol: "#1d2b3a" });
  s += pxSeq(0, 3, t, 8);
  if (n >= 1) {
    s += '<g data-seq="1/3" data-rise="6" data-ms="560"><path d="M106 70Q96 52 110 38Q124 26 116 12" fill="none" stroke="#cfd6dc" stroke-width="8" stroke-linecap="round"/>' + pxLabel(190, 80, "hot gases in tubes", 11) + pxLabel(190, 100, "water around them", 11) + "</g>";
  } else s += '<g data-seq="1/3" data-rise="6" data-ms="560"><path d="M106 70Q96 52 110 38Q124 26 116 12" fill="none" stroke="#cfd6dc" stroke-width="8" stroke-linecap="round"/></g>';
  if (n >= 2) s += '<g data-seq="2/3" data-rise="6" data-ms="560"><rect x="284" y="122" width="62" height="24" rx="4" fill="#8a6a3a" stroke="' + INK + '" stroke-width="2.2"/><path d="M266 140H284" stroke="' + INK + '" stroke-width="3"/><circle cx="298" cy="156" r="9" fill="#fbfbf4" stroke="' + INK + '" stroke-width="2.2"/><circle cx="332" cy="156" r="9" fill="#fbfbf4" stroke="' + INK + '" stroke-width="2.2"/></g>';
  return s + kCap(cap);
}

// ---- Egypt: the finished pyramid, now with a crew hauling a block on a sledge in the foreground
function pyrFinishedSVG(cap) {
  let s = pyrBase("The Great Pyramid at Giza") + pyrCourses(190, 172, 40, 128, 13) + pyrShade(190, 172, 40, 128) +
    '<g data-at="metres" data-rise="10"><path d="M344 40V172M338 40H350M338 172H350" stroke="#1d2b3a" stroke-width="2" fill="none"/>' +
    '<text class="svgt" x="340" y="112" text-anchor="end" style="font-size:15px">about</text><text class="svgt" x="340" y="130" text-anchor="end" style="font-size:15px">147 m</text></g>';
  s += '<path d="M0 176Q100 170 200 176T400 174V210H0Z" fill="#ecd49a" opacity=".9"/>';
  let crew = '<rect x="86" y="176" width="50" height="26" fill="#d9b86a" stroke="#1d2b3a" stroke-width="2"/><path d="M96 176V202M111 176V202M126 176V202M86 189H136" stroke="#1d2b3a" stroke-width="0.9" opacity=".35"/><path d="M80 206H142" stroke="#6b4a2f" stroke-width="4"/><path d="M86 192L40 196" stroke="#6b4a2f" stroke-width="2"/>' +
    kFigure(34, 206, 0.44, { robe: "#f2ead6", trim: "#c8432f", pose: "hold", walk: 20 }) + kFigure(62, 206, 0.44, { robe: "#efe3c4", trim: "#c8432f", pose: "hold", walk: 20 });
  s += '<g data-seq="0/1" data-rise="6" data-ms="620">' + crew + "</g>";
  return s + kCap(cap || "About 2.3 million blocks");
}

// ---- Swap plain text-card pictures for scenes. Matches a beat by the start of its narration.
function pxPatchAll() {
  [
    ["his-vikings", "How do we know about Viking York?", function () { return pxDigSVG("The dig"); }],
    ["his-greece", "Who built it? The architects Ictinus and Callicrates", function () { return pxBuildersSVG("The builders"); }],
    ["his-normans", "It is nearly 70 metres long and about 50 centimetres high.", function () { return pxStripLengthSVG("Length of the embroidery"); }]
  ].forEach(function (p) {
    const topic = TOPICS.filter(function (t) { return t.id === p[0]; })[0];
    if (!topic) throw new Error("px patch: unknown topic " + p[0]);
    let hit = 0;
    topic.levels.forEach(function (l) {
      l.lesson.forEach(function (b) { if (b.say && b.say.indexOf(p[1]) === 0 && typeof b.svg === "string") { b.svg = p[2](); hit++; } });
    });
    if (!hit) throw new Error("px patch: no beat for " + p[1]);
  });
}

// ================= Batch 2 (Build 67): physical things that were shown as text cards =================

// Trench cutaway. mode "q" shows a question mark, "finds" shows posts, a pot and cloth.
function pxTrenchSVG(cap, mode, note) {
  let s = tpBg(cap, "#dfe8ec", "#b5c88a") + kHills(70, 4, 9, "#a9c48a") + '<rect x="0" y="62" width="400" height="148" fill="#9bb87a"/>';
  s += '<rect x="40" y="66" width="320" height="126" fill="#7a6a4a" stroke="' + INK + '" stroke-width="2.4"/>';
  [["#8a7a58", 66, 26], ["#6a5a3c", 92, 30], ["#4f4230", 122, 32], ["#3e342a", 154, 38]].forEach(function (l) { s += '<rect x="42" y="' + l[1] + '" width="316" height="' + l[2] + '" fill="' + l[0] + '"/>'; });
  if (mode === "q") {
    s += pxSeq(0, 2, '<text class="svgt" x="200" y="150" text-anchor="middle" style="font-size:54px;fill:#fbfbf4;opacity:.85">?</text>', 6);
    s += pxSeq(1, 2, kFigure(336, 64, 0.42, { robe: "#6aa0c8", trim: "#2f5fd0", pose: "hold", hat: "cap" }) + pxLabel(200, 56, note || "What is left?", 13), 6);
  } else {
    s += pxSeq(0, 3, '<path d="M62 108V190M96 104V190M130 108V190" stroke="#1d1a17" stroke-width="8" stroke-linecap="round"/>' + pxLabel(96, 100, "Charred posts", 11), 6);
    s += pxSeq(1, 3, '<path d="M220 170Q214 152 232 150Q250 152 244 170Q236 178 220 170Z" fill="#b5703a" stroke="' + INK + '" stroke-width="1.6"/><path d="M224 152H240" stroke="' + INK + '" stroke-width="2"/>' + pxLabel(232, 148, "Pot", 11), 6);
    s += pxSeq(2, 3, '<path d="M290 168Q306 158 322 168Q338 178 352 166V184Q336 192 322 184Q306 176 290 186Z" fill="#d9c9a0" stroke="' + INK + '" stroke-width="1.6"/><path d="M296 172Q312 166 326 174M298 180Q312 174 326 182" stroke="#a8956a" stroke-width="1.2" fill="none"/>' + pxLabel(322, 150, "Cloth", 11), 6);
    s += pxLabel(200, 56, note || "What the dig found", 13);
  }
  return s + kCap(cap);
}

// Sutton Hoo, May 1939: Basil Brown digs into Mound 1 while the landowner watches.
function pxSuttonDigSVG(cap) {
  let s = tpBg(cap, "#e2eaf0", "#b9c98e") + kHills(110, 5, 11, "#a9c48a") + '<path d="M0 150Q200 140 400 150V210H0Z" fill="#a4bd78"/>';
  s += pxSeq(0, 3, '<path d="M60 160Q200 70 340 160Z" fill="#8fb064" stroke="' + INK + '" stroke-width="2.2"/><path d="M60 160Q200 70 340 160" stroke="#6f9048" stroke-width="3" fill="none"/>' + pxLabel(200, 96, "Mound 1", 13), 8);
  s += pxSeq(1, 3, '<path d="M190 160L196 124L232 128L238 160Z" fill="#4a3a2a" stroke="' + INK + '" stroke-width="2"/><path d="M196 124H232" stroke="#6b4a2f" stroke-width="3"/>' + kFigure(262, 170, 0.46, { robe: "#8a6a3a", trim: "#5a3f28", pose: "up", hat: "cap", hatCol: "#6b4a2f" }) + '<path d="M276 126L286 168" stroke="#6b4a2f" stroke-width="3"/><path d="M280 166H294L292 172H280Z" fill="#9aa0a6" stroke="' + INK + '" stroke-width="1.2"/>' + pxLabel(262, 196, "Basil Brown, May 1939", 11), 6);
  s += pxSeq(2, 3, kFigure(96, 176, 0.46, { robe: "#a84a6a", trim: "#6a2a44", hat: "cap", hatCol: "#6a2a44", dir: 1 }) + pxLabel(96, 202, "Edith Pretty, landowner", 11), 6);
  return s + kCap(cap);
}

// Iron tools from West Stow.
function pxToolsSVG(cap) {
  let s = tpBg(cap, "#efe6d2", "#d8c49a") + '<rect x="24" y="86" width="352" height="96" rx="8" fill="#b08a5a" stroke="' + INK + '" stroke-width="2.2"/><path d="M30 110H370M30 134H370M30 158H370" stroke="#8a6a3a" stroke-width="1.2" opacity=".7"/>';
  s += pxSeq(0, 2, '<path d="M60 160L100 130Q130 98 90 100Q112 114 74 150Z" fill="#aeb4ba" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/><path d="M60 160L48 176" stroke="#6b4a2f" stroke-width="9" stroke-linecap="round"/>' + pxLabel(90, 198, "Reaping hook", 12), 8);
  s += pxSeq(1, 2, '<path d="M230 104L292 160M292 104L230 160" stroke="#aeb4ba" stroke-width="8" stroke-linecap="round"/><path d="M230 104L292 160M292 104L230 160" stroke="' + INK + '" stroke-width="1.2" opacity=".5"/><circle cx="261" cy="132" r="5" fill="#6e7680" stroke="' + INK + '" stroke-width="1.4"/><circle cx="226" cy="166" r="9" fill="none" stroke="#6b4a2f" stroke-width="5"/><circle cx="296" cy="166" r="9" fill="none" stroke="#6b4a2f" stroke-width="5"/>' + pxLabel(262, 198, "Shears", 12), 8);
  s += '<text class="svgt" x="378" y="80" text-anchor="end" style="font-size:12px">Iron, from West Stow</text>';
  return s + kCap(cap);
}

// A castle with the keep standing out.
function pxKeepSVG(cap) {
  let s = tpBg(cap, "#cfe3f0", "#b5c88a") + kSun(48, 56, 11) + kHills(150, 4, 7, "#a9c48a") + '<path d="M0 176H400V210H0Z" fill="#8fae66"/>';
  s += pxSeq(0, 3, '<rect x="40" y="120" width="320" height="56" fill="#b8b4a6" stroke="' + INK + '" stroke-width="2.2"/><path d="M40 120V112H56V120H72V112H88V120H104V112H120V120M280 120V112H296V120H312V112H328V120H344V112H360V120" stroke="' + INK + '" stroke-width="2" fill="none"/><rect x="40" y="96" width="30" height="80" fill="#a6a294" stroke="' + INK + '" stroke-width="2.2"/><rect x="330" y="96" width="30" height="80" fill="#a6a294" stroke="' + INK + '" stroke-width="2.2"/><path d="M180 176V150Q200 132 220 150V176Z" fill="#4a3a2a" stroke="' + INK + '" stroke-width="2"/>', 8);
  s += pxSeq(1, 3, '<rect x="150" y="50" width="100" height="126" fill="#cbc7b8" stroke="' + INK + '" stroke-width="2.6"/><path d="M150 50V40H166V50H182V40H198V50H214V40H230V50H246V40H250V50" stroke="' + INK + '" stroke-width="2" fill="none"/><rect x="190" y="74" width="20" height="26" rx="10" fill="#2a2a32" stroke="' + INK + '" stroke-width="1.6"/><rect x="170" y="112" width="12" height="20" rx="6" fill="#2a2a32"/><rect x="218" y="112" width="12" height="20" rx="6" fill="#2a2a32"/>', 10);
  s += pxSeq(2, 3, pxLabel(322, 62, "Strongest tower", 12) + pxLabel(322, 86, "Last refuge", 12), 4);
  return s + kCap(cap);
}

// Three siege machines in front of a wall.
function pxSiegeSVG(cap) {
  let s = tpBg(cap, "#d8e6ee", "#b5c88a") + '<path d="M0 160H400V210H0Z" fill="#9aba70"/><rect x="330" y="70" width="70" height="92" fill="#b8b4a6" stroke="' + INK + '" stroke-width="2.4"/><path d="M330 70V62H346V70H362V62H378V70H394" stroke="' + INK + '" stroke-width="2" fill="none"/><path d="M340 162V130Q365 108 390 130V162Z" fill="#4a3a2a" stroke="' + INK + '" stroke-width="2"/>';
  s += pxSeq(0, 3, '<rect x="278" y="140" width="46" height="8" fill="#6b4a2f" stroke="' + INK + '" stroke-width="1.6"/><path d="M284 140V112L318 112V140" stroke="#6b4a2f" stroke-width="4" fill="none"/><rect x="262" y="120" width="68" height="10" rx="4" fill="#7a5a3a" stroke="' + INK + '" stroke-width="1.8"/><path d="M262 120V130" stroke="#9aa0a6" stroke-width="6"/><circle cx="288" cy="152" r="7" fill="#fbfbf4" stroke="' + INK + '" stroke-width="2"/><circle cx="316" cy="152" r="7" fill="#fbfbf4" stroke="' + INK + '" stroke-width="2"/>' + pxLabel(290, 182, "Battering ram", 11), 8);
  s += pxSeq(1, 3, '<path d="M170 156V64H214V156" stroke="#6b4a2f" stroke-width="5" fill="none"/><path d="M170 156H214M170 128H214M170 100H214M170 72H214" stroke="#6b4a2f" stroke-width="3"/><path d="M170 64L214 64" stroke="#6b4a2f" stroke-width="6"/><path d="M214 72L246 72L246 66" stroke="#8a6a3a" stroke-width="4" fill="none"/><circle cx="178" cy="162" r="7" fill="#fbfbf4" stroke="' + INK + '" stroke-width="2"/><circle cx="208" cy="162" r="7" fill="#fbfbf4" stroke="' + INK + '" stroke-width="2"/>' + pxLabel(192, 182, "Siege tower", 11), 8);
  s += pxSeq(2, 3, '<path d="M30 150L58 150L72 100M72 100L40 62" stroke="#6b4a2f" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M40 62Q28 66 30 80" stroke="#1d2b3a" stroke-width="2" fill="none"/><circle cx="30" cy="84" r="6" fill="#9aa0a6" stroke="' + INK + '" stroke-width="1.6"/><path d="M60 150V162M30 150V162" stroke="#6b4a2f" stroke-width="5"/><path d="M96 50Q124 24 152 52" stroke="#1d2b3a" stroke-width="1.4" fill="none" stroke-dasharray="4 4"/><circle cx="154" cy="54" r="5" fill="#9aa0a6" stroke="' + INK + '" stroke-width="1.4"/>' + pxLabel(66, 182, "Trebuchet", 11), 8);
  return s + kCap(cap);
}

// Cattle, pigs and sheep, with bones.
function pxAnimalsSVG(cap) {
  let s = tpBg(cap, "#dfeaf0", "#b9cf90") + kHills(120, 5, 3, "#a9c48a") + '<path d="M0 140Q200 130 400 140V210H0Z" fill="#a4c47c"/>';
  s += pxSeq(0, 4, '<g><ellipse cx="86" cy="140" rx="34" ry="18" fill="#c98f5a" stroke="' + INK + '" stroke-width="2"/><path d="M62 150V172M78 152V172M98 152V172M112 150V172" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/><ellipse cx="46" cy="132" rx="13" ry="10" fill="#c98f5a" stroke="' + INK + '" stroke-width="2"/><path d="M38 124L32 114M54 124L60 114" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/><circle cx="42" cy="132" r="1.6" fill="' + INK + '"/><ellipse cx="90" cy="136" rx="9" ry="6" fill="#f3e3c4" opacity=".7"/></g>', 8);
  s += pxSeq(1, 4, '<g><ellipse cx="206" cy="148" rx="26" ry="14" fill="#e8b0a4" stroke="' + INK + '" stroke-width="2"/><path d="M190 156V170M204 158V170M218 158V170M230 154V170" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/><circle cx="178" cy="144" r="10" fill="#e8b0a4" stroke="' + INK + '" stroke-width="2"/><ellipse cx="170" cy="147" rx="5" ry="4" fill="#d9958a" stroke="' + INK + '" stroke-width="1.2"/><path d="M182 134L188 128L190 136Z" fill="#d9958a" stroke="' + INK + '" stroke-width="1"/><circle cx="178" cy="141" r="1.5" fill="' + INK + '"/><path d="M232 146q6 -4 4 -9" stroke="' + INK + '" stroke-width="2" fill="none"/></g>', 8);
  s += pxSeq(2, 4, '<g><circle cx="306" cy="140" r="12" fill="#f3efe4" stroke="' + INK + '" stroke-width="1.8"/><circle cx="322" cy="136" r="12" fill="#f3efe4" stroke="' + INK + '" stroke-width="1.8"/><circle cx="338" cy="142" r="12" fill="#f3efe4" stroke="' + INK + '" stroke-width="1.8"/><circle cx="322" cy="148" r="13" fill="#f3efe4" stroke="' + INK + '" stroke-width="1.8"/><ellipse cx="290" cy="148" rx="8" ry="9" fill="#d8cdb4" stroke="' + INK + '" stroke-width="1.8"/><path d="M308 158V172M336 158V172" stroke="' + INK + '" stroke-width="3.4" stroke-linecap="round"/></g>', 8);
  s += pxSeq(3, 4, pxLabel(86, 196, "Cattle", 12) + pxLabel(206, 196, "Pigs", 12) + pxLabel(318, 196, "Sheep", 12) + '<path d="M120 62Q130 56 142 62Q130 70 120 62ZM136 66L150 72" stroke="' + INK + '" stroke-width="2" fill="#f3efe4"/>' + pxLabel(250, 70, "Bones suggest these animals", 12), 4);
  return s + kCap(cap);
}

// Three ideas for the roof, none of them known.
function pxRoofsSVG(cap) {
  let s = tpBg(cap, "#e3ecf0", "#c8d6a0") + '<path d="M0 168H400V210H0Z" fill="#a9bf80"/>';
  function wall(x) { return '<rect x="' + x + '" y="118" width="96" height="50" fill="#a8a89a" stroke="' + INK + '" stroke-width="2.2"/><path d="M' + x + " 138H" + (x + 96) + "M" + x + " 152H" + (x + 96) + '" stroke="#6e6e62" stroke-width="1.2" opacity=".6"/><rect x="' + (x + 38) + '" y="140" width="20" height="28" fill="#4a3a2a" stroke="' + INK + '" stroke-width="1.6"/>'; }
  s += pxSeq(0, 3, wall(16) + '<path d="M8 120L64 76L120 120Z" fill="#d6b45a" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/><path d="M24 114L64 84M44 116L74 92M64 118L84 100" stroke="#a98a34" stroke-width="1.4"/>' + pxLabel(64, 190, "Thatch", 12), 8);
  s += pxSeq(1, 3, wall(152) + '<path d="M144 120L200 80L256 120Z" fill="#8a8f98" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/><path d="M158 114H242M170 104H230M182 94H218" stroke="#5a5f68" stroke-width="1.6"/>' + pxLabel(200, 190, "Stone slabs", 12), 8);
  s += pxSeq(2, 3, wall(288) + '<path d="M280 120Q336 56 392 120" fill="#efe9dc" stroke="' + INK + '" stroke-width="2.2"/><path d="M296 118Q336 74 376 118M312 118Q336 90 360 118" stroke="#b8ae96" stroke-width="2" fill="none"/>' + pxLabel(336, 190, "Whalebone", 12), 8);
  s += '<text class="svgt" x="200" y="66" text-anchor="middle" style="font-size:20px;fill:#c8432f">? ? ?</text>' + pxLabel(200, 54, "Ideas, not facts", 12);
  return s + kCap(cap);
}

function pxPatchAll2() {
  [
    ["his-anglosaxon", "In May 1939 a self-taught excavator", function () { return pxSuttonDigSVG("The dig"); }, null],
    ["his-anglosaxon", "Farmers use iron reaping hooks and shears.", function () { return pxToolsSVG("Tools"); }, null],
    ["his-castles", "At the heart stood the keep", function () { return pxKeepSVG("The keep"); }, null],
    ["his-castles", "Attackers had many tools.", function () { return pxSiegeSVG("Siege tools"); }, null],
    ["his-skara", "Animal bones suggest they kept cattle, pigs and sheep.", function () { return pxAnimalsSVG("Kept animals"); }, null],
    ["his-skara", "Idea: the roof was whalebone or thatch.", function () { return pxRoofsSVG("Roof ideas"); }, null]
  ].forEach(function (p) {
    const topic = TOPICS.filter(function (t) { return t.id === p[0]; })[0];
    if (!topic) throw new Error("px patch2: unknown topic " + p[0]);
    let hit = 0;
    topic.levels.forEach(function (l) {
      l.lesson.forEach(function (b) {
        if (b.say && b.say.indexOf(p[1]) === 0 && typeof b.svg === "string") { b.svg = p[2](); if (p[3] && typeof b.reveal === "string") b.reveal = p[3](); hit++; }
      });
    });
    if (!hit) throw new Error("px patch2: no beat for " + p[1]);
  });
}

// ================= Batch 3 (Build 68) =================
function pxCoinsSVG(cap, shown) {
  let s = tpBg(cap, "#efe6d2", "#d8c49a") + '<rect x="30" y="110" width="340" height="72" rx="8" fill="#6b4a2f" stroke="' + INK + '" stroke-width="2.2"/>';
  [[110, 120], [200, 108], [290, 122]].forEach(function (c, i) {
    s += pxSeq(i, 3, '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="30" fill="#e8b93c" stroke="' + INK + '" stroke-width="2.4"/><circle cx="' + c[0] + '" cy="' + c[1] + '" r="22" fill="none" stroke="#b8891c" stroke-width="1.6"/><path d="M' + c[0] + " " + (c[1] - 12) + "V" + (c[1] + 12) + "M" + (c[0] - 12) + " " + c[1] + "H" + (c[0] + 12) + '" stroke="#8a6410" stroke-width="3" stroke-linecap="round"/>', 6);
  });
  s += shown ? pxSeq(0, 1, pxLabel(200, 66, "610 to 635", 15) + pxLabel(200, 198, "The burial's date", 12), 4) : '<text class="svgt" x="200" y="74" text-anchor="middle" style="font-size:40px;fill:#c8432f">?</text>' + pxLabel(200, 198, "Gold coins from the ship", 12);
  return s + kCap(cap);
}

function pxMurderHolesSVG(cap) {
  let s = tpBg(cap, "#d9e2e8", "#9a9a8c") + '<rect x="40" y="50" width="320" height="140" fill="#b8b4a6" stroke="' + INK + '" stroke-width="2.4"/><rect x="120" y="86" width="160" height="104" fill="#4a4338" stroke="' + INK + '" stroke-width="2.4"/><path d="M40 74H360M40 108H120M280 108H360M40 142H120M280 142H360" stroke="#8a8678" stroke-width="1.2"/>';
  s += '<rect x="120" y="86" width="160" height="12" fill="#2a251e"/>';
  [150, 200, 250].forEach(function (x) { s += '<rect x="' + (x - 8) + '" y="86" width="16" height="12" fill="#0f0d0a" stroke="' + INK + '" stroke-width="1.4"/>'; });
  s += pxSeq(0, 2, '<path d="M150 102V150M200 102V150M250 102V150" stroke="#e8b93c" stroke-width="3" stroke-dasharray="4 5" stroke-linecap="round"/><circle cx="150" cy="154" r="5" fill="#9aa0a6" stroke="' + INK + '" stroke-width="1.2"/><circle cx="250" cy="154" r="5" fill="#9aa0a6" stroke="' + INK + '" stroke-width="1.2"/>' + kFigure(200, 188, 0.46, { robe: "#6a7a8a", trim: "#3a4a5a", hat: "helmet", hatCol: "#9aa0a6", item: "shield" }), 6);
  s += pxSeq(1, 2, pxLabel(100, 70, "Holes in the roof", 11) + pxLabel(304, 70, "Boiling oil: a myth", 11), 4);
  return s + kCap(cap);
}

function pxRavensSVG(cap) {
  let s = tpBg(cap, "#d4e0ea", "#a4bd78") + '<path d="M0 170H400V210H0Z" fill="#9aba70"/><rect x="130" y="50" width="140" height="120" fill="#d6d2c4" stroke="' + INK + '" stroke-width="2.6"/>';
  [[130, 50], [262, 50]].forEach(function (t) { s += '<rect x="' + (t[0] - 6) + '" y="' + (t[1] - 16) + '" width="20" height="40" fill="#cbc7b8" stroke="' + INK + '" stroke-width="2.2"/><path d="M' + (t[0] - 6) + " " + (t[1] - 16) + "l10 -12l10 12" + '" fill="#5a6a7a" stroke="' + INK + '" stroke-width="2"/>'; });
  s += '<path d="M150 50V44H166V50H182V44H198V50H214V44H230V50H246V44H262" stroke="' + INK + '" stroke-width="2" fill="none"/><rect x="190" y="92" width="20" height="28" rx="10" fill="#2a2a32"/><rect x="150" y="110" width="12" height="20" rx="6" fill="#2a2a32"/><rect x="238" y="110" width="12" height="20" rx="6" fill="#2a2a32"/>';
  function raven(x, y, f) { return '<g transform="translate(' + x + " " + y + ") scale(" + f + ' 1)"><ellipse cx="0" cy="0" rx="11" ry="7" fill="#1d1d26" stroke="' + INK + '" stroke-width="1.2"/><circle cx="-10" cy="-5" r="5.5" fill="#1d1d26"/><path d="M-15 -5L-23 -3L-15 -2Z" fill="#33333f"/><path d="M8 2L22 8L6 6Z" fill="#1d1d26"/><circle cx="-11" cy="-6" r="1.2" fill="#fbfbf4"/><path d="M-3 7V13M3 7V13" stroke="#1d1d26" stroke-width="1.6"/></g>'; }
  [[40, 168, 1], [78, 176, 1], [300, 170, -1], [338, 178, -1], [110, 186, 1], [362, 190, -1]].forEach(function (r, i) { s += pxSeq(i, 6, raven(r[0], r[1] - 8, r[2]), 6); });
  s += pxLabel(200, 198, "At least six ravens kept", 12);
  return s + kCap(cap);
}

function pxCarvedStonesSVG(cap) {
  let s = tpBg(cap, "#e6e9dc", "#c9c3a8") + '<rect x="20" y="124" width="360" height="64" rx="8" fill="#8f8a7c" stroke="' + INK + '" stroke-width="2.2"/>';
  s += pxSeq(0, 3, '<circle cx="110" cy="116" r="40" fill="#a9a496" stroke="' + INK + '" stroke-width="2.4"/><circle cx="96" cy="104" r="9" fill="#8f8a7c" stroke="' + INK + '" stroke-width="1.6"/><circle cx="124" cy="104" r="9" fill="#8f8a7c" stroke="' + INK + '" stroke-width="1.6"/><circle cx="110" cy="130" r="9" fill="#8f8a7c" stroke="' + INK + '" stroke-width="1.6"/><circle cx="82" cy="124" r="7" fill="#8f8a7c" stroke="' + INK + '" stroke-width="1.4"/><circle cx="138" cy="124" r="7" fill="#8f8a7c" stroke="' + INK + '" stroke-width="1.4"/>', 8);
  s += pxSeq(1, 3, '<rect x="206" y="82" width="76" height="70" rx="8" fill="#a9a496" stroke="' + INK + '" stroke-width="2.4"/><path d="M222 100Q244 88 266 100Q244 112 222 100ZM222 124Q244 112 266 124Q244 136 222 124Z" fill="none" stroke="#6e6a5c" stroke-width="2.4"/><path d="M244 88V136" stroke="#6e6a5c" stroke-width="2"/>', 8);
  s += pxSeq(2, 3, pxLabel(110, 176, "Found: carved stones", 11) + pxLabel(290, 176, "Idea: rituals?", 11) + '<text class="svgt" x="330" y="104" text-anchor="middle" style="font-size:34px;fill:#c8432f">?</text>', 4);
  return s + kCap(cap);
}

// Patch beats in lesson arrays and in predict-engine configs.
function pxPatchBeat(topicId, prefix, svgFn, revealFn) {
  const topic = TOPICS.filter(function (t) { return t.id === topicId; })[0];
  if (!topic) throw new Error("px patch3: unknown topic " + topicId);
  let hit = 0;
  function fix(b) {
    if (b && b.say && b.say.indexOf(prefix) === 0 && typeof b.svg === "string") {
      if (svgFn) b.svg = svgFn();
      if (revealFn && typeof b.reveal === "string") b.reveal = revealFn();
      hit++;
    }
  }
  topic.levels.forEach(function (l) {
    (l.lesson || []).forEach(fix);
    if (l.do && l.do.cfg && l.do.cfg.beats) l.do.cfg.beats.forEach(fix);
  });
  if (!hit) throw new Error("px patch3: no beat for " + prefix);
}

function pxPatchAll3() {
  pxPatchBeat("his-bronze-iron", "Archaeologists dig 3,000 years later.", function () { return pxTrenchSVG("Digging", "q", "What is left?"); }, function () { return pxTrenchSVG("The dig", "finds", "What the dig found"); });
  pxPatchBeat("his-bronze-iron", "What caused the fire?", function () { return bnStiltSVG("The fire", 2); }, null);
  pxPatchBeat("his-anglosaxon", "The coins give a date.", function () { return pxCoinsSVG("Coins", false); }, function () { return pxCoinsSVG("Coins", true); });
  pxPatchBeat("his-castles", "Claim: murder holes poured boiling oil", function () { return pxMurderHolesSVG("Murder holes"); }, null);
  pxPatchBeat("his-castles", "Claim: if the Tower's ravens leave", function () { return pxRavensSVG("Ravens"); }, null);
  pxPatchBeat("his-skara", "Carved stone objects may have been", function () { return pxCarvedStonesSVG("Carved stones"); }, null);
}

// ================= Batch 4 (Build 69) =================
function pxHead(x, y, k) {
  const hair = ["#2a2a32", "#33302c", "#2a2a32", "#3a332c", "#2a2a32"][k % 5];
  const ey = 2 + (k % 3), mw = 4 + (k % 2) * 2;
  return '<g><path d="M' + (x - 22) + " " + (y + 40) + "V" + (y + 56) + "H" + (x + 22) + "V" + (y + 40) + 'Z" fill="#a8977c" stroke="' + INK + '" stroke-width="1.6"/><ellipse cx="' + x + '" cy="' + y + '" rx="' + (19 + (k % 2)) + '" ry="25" fill="#c1ad8c" stroke="' + INK + '" stroke-width="2"/><path d="M' + (x - 20) + " " + (y - 6) + "Q" + x + " " + (y - 40 - k % 3 * 2) + " " + (x + 20) + " " + (y - 6) + "Q" + x + " " + (y - 16) + " " + (x - 20) + " " + (y - 6) + 'Z" fill="' + hair + '"/><path d="M' + (x - 11) + " " + (y - 2 + ey) + "h7M" + (x + 4) + " " + (y - 2 + ey) + 'h7" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/><path d="M' + x + " " + (y + 2) + "l-2 " + (7 + k % 2 * 2) + "h4" + '" stroke="#8a7a60" stroke-width="1.6" fill="none"/><path d="M' + (x - mw) + " " + (y + 15) + "h" + mw * 2 + '" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/></g>';
}
function pxTerracottaFacesSVG(cap) {
  let s = tpBg(cap, "#e9e1cf", "#cdb98f") + '<rect x="20" y="152" width="360" height="26" rx="6" fill="#a8956a" stroke="' + INK + '" stroke-width="2"/>';
  [60, 130, 200, 270, 340].forEach(function (x, i) { s += pxSeq(i, 6, pxHead(x, 106, i), 6); });
  s += pxSeq(5, 6, pxLabel(200, 62, "At least ten moulds, each face finished by hand", 12), 4);
  return s + kCap(cap);
}
function pxTombWhereSVG(cap) {
  let s = tpBg(cap, "#dfe8ec", "#b7c58c") + kHills(120, 6, 5, "#a9c48a") + '<path d="M0 150H400V210H0Z" fill="#a4bd78"/>';
  s += pxSeq(0, 3, '<path d="M30 152Q90 62 150 152Z" fill="#8fb064" stroke="' + INK + '" stroke-width="2.4"/>' + pxLabel(90, 190, "Tomb mound, Mount Li", 11), 8);
  s += pxSeq(1, 3, '<rect x="250" y="120" width="120" height="50" fill="#a8774a" stroke="' + INK + '" stroke-width="2.4"/><path d="M262 130V162M278 130V162M294 130V162M310 130V162M326 130V162M342 130V162M358 130V162" stroke="#7a5030" stroke-width="5"/>' + pxLabel(310, 190, "The army pits", 11), 8);
  s += pxSeq(2, 3, '<path d="M154 140H246" stroke="' + INK + '" stroke-width="2.4"/><path d="M154 134V146M246 134V146" stroke="' + INK + '" stroke-width="2.4"/>' + pxLabel(200, 124, "1.5 km east", 11), 4);
  return s + kCap(cap);
}
function pxFourPitsSVG(cap) {
  let s = tpBg(cap, "#e9e1cf", "#cdb98f");
  const P = [[28, "Pit 1", 3], [112, "Pit 2", 2], [196, "Pit 3", 1], [280, "Pit 4", 0]];
  P.forEach(function (p, i) {
    s += pxSeq(i, 4, '<rect x="' + p[0] + '" y="70" width="76" height="100" fill="#a8774a" stroke="' + INK + '" stroke-width="2.4"/>' + (p[2] === 3 ? '<path d="M38 84H94M38 100H94M38 116H94M38 132H94M38 148H94" stroke="#7a5030" stroke-width="5" stroke-dasharray="4 3"/>' : p[2] === 2 ? '<path d="M122 86H178M122 104H178" stroke="#7a5030" stroke-width="5" stroke-dasharray="4 3"/><circle cx="134" cy="136" r="9" fill="none" stroke="#7a5030" stroke-width="3"/><circle cx="164" cy="136" r="9" fill="none" stroke="#7a5030" stroke-width="3"/><path d="M134 136H164" stroke="#7a5030" stroke-width="3"/>' : p[2] === 1 ? '<path d="M222 120L234 100L246 120L258 100L270 120" stroke="#7a5030" stroke-width="4" fill="none"/><rect x="222" y="124" width="48" height="14" fill="#7a5030"/>' : '<text class="svgt" x="318" y="130" text-anchor="middle" style="font-size:12px;fill:#fbfbf4">empty</text>') + pxLabel(p[0] + 38, 192, p[1], 12), 6);
  });
  s += '<text class="svgt" x="200" y="60" text-anchor="middle" style="font-size:11px">Infantry, cavalry and chariots, command post, empty</text>';
  return s + kCap(cap);
}
function pxJomonPotSVG(cap) {
  let s = tpBg(cap, "#e8e0cf", "#c7b88f");
  s += pxSeq(0, 2, '<path d="M130 64H270Q290 100 262 150Q240 182 200 182Q160 182 138 150Q110 100 130 64Z" fill="#b5835a" stroke="' + INK + '" stroke-width="2.6"/><ellipse cx="200" cy="64" rx="70" ry="10" fill="#8a5f3c" stroke="' + INK + '" stroke-width="2.2"/>', 8);
  s += pxSeq(1, 2, '<path d="M136 86Q200 100 264 86M132 104Q200 118 268 104M134 122Q200 136 266 122M142 140Q200 152 258 140M156 158Q200 168 244 158" stroke="#7a5030" stroke-width="2.4" fill="none" stroke-dasharray="6 3"/>' + pxLabel(330, 110, "Cord marks", 12) + pxLabel(200, 200, "Odai Yamamoto I, about 14,500 BCE", 11), 4);
  return s + kCap(cap);
}
function pxPitHouseSVG(cap) {
  let s = tpBg(cap, "#dfe8ec", "#b7c58c") + '<path d="M0 100H400V210H0Z" fill="#8a6f4a"/><path d="M0 100H400" stroke="' + INK + '" stroke-width="2"/>';
  s += pxSeq(0, 3, '<path d="M90 100V150Q90 168 110 168H290Q310 168 310 150V100Z" fill="#c9ad80" stroke="' + INK + '" stroke-width="2.4"/>', 6);
  s += pxSeq(1, 3, '<path d="M80 100L200 40L320 100Z" fill="#d6b45a" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/><path d="M110 92L200 52M150 94L220 58M190 96L250 66" stroke="#a98a34" stroke-width="1.6"/>', 6);
  s += pxSeq(2, 3, kFigure(200, 168, 0.4, { robe: "#8a6a4a", trim: "#5a3f28", hat: "none" }) + pxLabel(200, 196, "Partly below ground", 12), 4);
  return s + kCap(cap);
}
function pxBeninPlaqueSVG(cap) {
  let s = tpBg(cap, "#efe4cf", "#d3b98a") + '<rect x="110" y="40" width="180" height="140" rx="8" fill="#b88a3a" stroke="' + INK + '" stroke-width="2.6"/><rect x="120" y="50" width="160" height="120" rx="5" fill="none" stroke="#8a6410" stroke-width="2.4"/>';
  s += pxSeq(0, 3, '<circle cx="200" cy="92" r="13" fill="#c99a48" stroke="' + INK + '" stroke-width="2"/><path d="M180 82Q200 60 220 82" fill="#8a6410" stroke="' + INK + '" stroke-width="1.6"/><rect x="186" y="104" width="28" height="50" rx="8" fill="#c99a48" stroke="' + INK + '" stroke-width="2"/><path d="M186 112H214M186 124H214" stroke="#8a6410" stroke-width="1.6"/>' + pxLabel(200, 196, "The Oba", 12), 6);
  s += pxSeq(1, 3, '<path d="M134 70L150 150M134 150L148 120M146 80L168 76" stroke="#6b4a1a" stroke-width="3.4" stroke-linecap="round"/><path d="M130 66L142 60L146 72Z" fill="#8a6410" stroke="' + INK + '" stroke-width="1.4"/>' + pxLabel(78, 120, "Warriors", 12), 6);
  s += pxSeq(2, 3, '<path d="M236 148Q250 124 270 132Q276 144 264 150Q250 158 236 148Z" fill="#c99a48" stroke="' + INK + '" stroke-width="1.8"/><path d="M270 132L278 124M252 128L256 120" stroke="' + INK + '" stroke-width="2"/><circle cx="252" cy="138" r="1.6" fill="' + INK + '"/><circle cx="260" cy="142" r="1.6" fill="' + INK + '"/>' + pxLabel(330, 120, "Leopards", 12), 6);
  return s + kCap(cap);
}
function pxStageSVG(cap) {
  let s = tpBg(cap, "#e9dccb", "#b07a4a") + '<rect x="30" y="60" width="340" height="110" fill="#6b3a2a" stroke="' + INK + '" stroke-width="2.6"/><path d="M30 60Q200 30 370 60" fill="#8a2f2f" stroke="' + INK + '" stroke-width="2.4"/><path d="M60 62V170M110 62V170M290 62V170M340 62V170" stroke="#5a2a1f" stroke-width="3"/><rect x="20" y="170" width="360" height="20" fill="#8a5f3c" stroke="' + INK + '" stroke-width="2.2"/>';
  s += pxSeq(0, 2, kFigure(120, 176, 0.5, { robe: "#2f5fd0", trim: "#1d2b6a", hat: "cap", hatCol: "#1d2b6a", pose: "up" }) + pxLabel(120, 206, "Shakespeare", 11), 6);
  s += pxSeq(1, 2, kFigure(280, 176, 0.5, { robe: "#8a4a9e", trim: "#5a2a6a", hat: "cap", hatCol: "#5a2a6a", dir: -1, pose: "hold" }) + pxLabel(280, 206, "Marlowe", 11) + pxLabel(200, 130, "1590s", 12), 6);
  return s + kCap(cap);
}
function pxCellarSVG(cap) {
  let s = tpBg(cap, "#4a4a54", "#3a342a") + '<rect x="30" y="50" width="340" height="130" fill="#5a4f42" stroke="' + INK + '" stroke-width="2.6"/><path d="M30 80H370M30 110H370M30 140H370M110 50V80M200 80V110M290 50V80M150 110V140" stroke="#463c30" stroke-width="2"/><rect x="30" y="170" width="340" height="14" fill="#2a251e"/>';
  s += pxSeq(0, 3, '<path d="M170 80Q170 60 190 60Q210 60 210 80V100H170Z" fill="#e8b93c" opacity=".35"/><rect x="180" y="72" width="20" height="28" rx="4" fill="#9aa0a6" stroke="' + INK + '" stroke-width="1.6"/><path d="M190 72V64" stroke="' + INK + '" stroke-width="2"/><circle cx="190" cy="60" r="5" fill="#f0b429"/>', 6);
  s += pxSeq(1, 3, '<path d="M240 172Q290 150 300 120Q306 108 322 112" stroke="#c8b070" stroke-width="3" fill="none" stroke-dasharray="6 3"/><rect x="236" y="164" width="30" height="8" rx="2" fill="#e8e0c8" stroke="' + INK + '" stroke-width="1.4"/>' + pxLabel(290, 98, "Fuses and matches", 11), 6);
  s += pxSeq(2, 3, kFigure(100, 180, 0.62, { robe: "#5a5a66", trim: "#33333f", hat: "cap", hatCol: "#33333f", dir: 1 }), 6);
  return s + kCap(cap);
}
function pxSiegeFireSVG(cap) {
  let s = tpBg(cap, "#d4dde6", "#9aba70") + '<path d="M0 170H400V210H0Z" fill="#9aba70"/><rect x="120" y="60" width="160" height="112" fill="#cbc7b8" stroke="' + INK + '" stroke-width="2.6"/><path d="M120 60V50H136V60H152V50H168V60H184V50H200V60H216" stroke="' + INK + '" stroke-width="2" fill="none"/><rect x="190" y="86" width="20" height="28" rx="10" fill="#2a2a32"/><rect x="146" y="108" width="12" height="20" rx="6" fill="#2a2a32"/>';
  s += pxSeq(0, 2, '<path d="M236 172Q248 140 262 120Q268 148 280 172Z" fill="#e8742a" stroke="' + INK + '" stroke-width="1.8"/><path d="M248 172Q258 150 266 138Q268 156 274 172Z" fill="#f0b429"/>' + pxLabel(320, 196, "Fire set under the keep", 11), 6);
  s += pxSeq(1, 2, '<path d="M216 50H280V172H216Z" fill="#9a968a" opacity=".0"/><path d="M216 60L240 90L228 120L252 150L240 172H280V60Z" fill="#8a8678" opacity=".55" stroke="' + INK + '" stroke-width="1.6" stroke-dasharray="5 4"/><rect x="296" y="150" width="14" height="10" fill="#9a968a" stroke="' + INK + '" stroke-width="1.4"/><rect x="312" y="158" width="12" height="8" fill="#9a968a" stroke="' + INK + '" stroke-width="1.4"/>' + pxLabel(330, 60, "A corner falls", 12), 6);
  return s + kCap(cap);
}

function pxPatchAll4() {
  pxPatchBeat("his-china", "Every face is different.", function () { return pxTerracottaFacesSVG("Faces"); }, null);
  pxPatchBeat("his-china", "The tomb mound is at Mount Li.", function () { return pxTombWhereSVG("Where"); }, null);
  pxPatchBeat("his-china", "Four main pits.", function () { return pxFourPitsSVG("Four pits"); }, null);
  pxPatchBeat("his-japan", "Long before, in the Jomon period", function () { return pxJomonPotSVG("Jomon pottery"); }, null);
  pxPatchBeat("his-japan", "Pit-houses were the most commonly used", function () { return pxPitHouseSVG("Houses"); }, null);
  pxPatchBeat("his-benin", "The plaques show the Oba", function () { return pxBeninPlaqueSVG("What plaques show"); }, null);
  pxPatchBeat("his-tudors", "Plays flourished too.", function () { return pxStageSVG("Theatre"); }, null);
  pxPatchBeat("his-stuarts", "A man calling himself John Johnson", function () { return pxCellarSVG("Found in the cellar"); }, null);
  pxPatchBeat("his-magna", "The defenders held out for weeks.", function () { return pxSiegeFireSVG("Siege fire"); }, null);
}

// ================= Batch 5 (Build 70) =================
function pxScholarDeskSVG(cap) {
  let s = tpBg(cap, "#efe6d2", "#c8a878") + '<rect x="40" y="130" width="320" height="16" rx="4" fill="#8a5f3c" stroke="' + INK + '" stroke-width="2.4"/><path d="M60 146V190M340 146V190" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>';
  s += pxSeq(0, 3, '<rect x="70" y="118" width="70" height="12" fill="#f4eedc" stroke="' + INK + '" stroke-width="1.8"/><rect x="74" y="108" width="66" height="10" fill="#fbf6e6" stroke="' + INK + '" stroke-width="1.8"/><rect x="72" y="98" width="68" height="10" fill="#f4eedc" stroke="' + INK + '" stroke-width="1.8"/>' + pxLabel(105, 82, "Paper from a Baghdad mill", 11), 6);
  s += pxSeq(1, 3, kFigure(210, 136, 0.62, { robe: "#2f6a8a", trim: "#1d3f55", hat: "cap", hatCol: "#f0e8d0", pose: "hold" }), 6);
  s += pxSeq(2, 3, '<path d="M262 128L292 120L322 128V112L292 104L262 112Z" fill="#fbf6e6" stroke="' + INK + '" stroke-width="1.8"/><path d="M292 104V120M270 114L286 110M270 120L286 116M298 110L314 114M298 116L314 120" stroke="#8a7a60" stroke-width="1.3"/>' + pxLabel(292, 92, "Book, copied by hand", 11), 6);
  return s + kCap(cap);
}
function pxMachinesSVG(cap) {
  let s = tpBg(cap, "#e3ecef", "#c9b98f") + '<rect x="20" y="164" width="360" height="26" fill="#b5a47a" stroke="' + INK + '" stroke-width="2"/>';
  s += pxSeq(0, 2, '<path d="M60 164Q60 138 100 138H160Q200 138 200 164Z" fill="#6aa0c8" stroke="' + INK + '" stroke-width="2.4"/><rect x="124" y="104" width="12" height="34" fill="#9aa0a6" stroke="' + INK + '" stroke-width="1.6"/><path d="M130 104Q108 76 90 100M130 104Q130 70 130 62M130 104Q152 76 170 100" stroke="#4a8ac8" stroke-width="3" fill="none"/>' + pxLabel(130, 194, "Fountain: water pressure", 11), 6);
  s += pxSeq(1, 2, '<rect x="276" y="150" width="40" height="14" rx="3" fill="#b88a3a" stroke="' + INK + '" stroke-width="2"/><path d="M296 150V110" stroke="' + INK + '" stroke-width="3"/><path d="M284 110H308L304 90H288Z" fill="#e8b93c" stroke="' + INK + '" stroke-width="2"/><path d="M296 90Q290 76 296 66Q302 76 296 90Z" fill="#f0b429" stroke="' + INK + '" stroke-width="1.4"/>' + pxLabel(296, 194, "Lamp: self-trimming", 11), 6);
  return s + kCap(cap);
}
function pxBeardTaxSVG(cap) {
  let s = tpBg(cap, "#dfe5ea", "#9fb0a0") + '<path d="M0 160H400V210H0Z" fill="#8fa58a"/>';
  s += pxSeq(0, 3, kFigure(130, 170, 0.78, { robe: "#8a2f3a", trim: "#d9a43a", hat: "cap", hatCol: "#5a2a2a", skin: "#d9a67a" }) + '<path d="M118 98Q130 126 142 98Q130 108 118 98Z" fill="#3a2a22" stroke="' + INK + '" stroke-width="1.4"/>', 6);
  s += pxSeq(1, 3, '<path d="M214 130Q206 110 226 108Q246 110 238 130Q232 144 214 130Z" fill="#8a6a3a" stroke="' + INK + '" stroke-width="2"/><path d="M220 108Q226 98 232 108" stroke="' + INK + '" stroke-width="2" fill="none"/><circle cx="270" cy="130" r="12" fill="#d9c27a" stroke="' + INK + '" stroke-width="2"/><circle cx="294" cy="140" r="12" fill="#d9c27a" stroke="' + INK + '" stroke-width="2"/><circle cx="256" cy="150" r="12" fill="#d9c27a" stroke="' + INK + '" stroke-width="2"/>' + pxLabel(260, 86, "100 rubles a year for a boyar", 12), 6);
  s += pxSeq(2, 3, pxLabel(300, 190, "Beard tax, 1698", 12), 4);
  return s + kCap(cap);
}
function pxCinemaSVG(cap) {
  let s = tpBg(cap, "#2a2f45", "#3a3a44") + '<path d="M0 170H400V210H0Z" fill="#4a4a54"/><rect x="70" y="60" width="260" height="112" fill="#a8483a" stroke="' + INK + '" stroke-width="2.6"/><rect x="60" y="48" width="280" height="18" fill="#6a2a22" stroke="' + INK + '" stroke-width="2.2"/>';
  s += pxSeq(0, 3, '<rect x="120" y="76" width="160" height="28" rx="4" fill="#f4e7a0" stroke="' + INK + '" stroke-width="2"/><text class="svgt" x="200" y="96" text-anchor="middle" style="font-size:16px;fill:#6a2a22">CINEMA</text>' + [86, 106, 126, 146, 166, 186, 206, 226, 246, 266].map(function (x) { return ""; }).join("") + '<circle cx="86" cy="90" r="4" fill="#f0b429"/><circle cx="314" cy="90" r="4" fill="#f0b429"/>', 6);
  s += pxSeq(1, 3, '<rect x="170" y="116" width="60" height="56" fill="#3a2a22" stroke="' + INK + '" stroke-width="2"/><rect x="90" y="114" width="40" height="40" fill="#e8d8a8" stroke="' + INK + '" stroke-width="1.8"/><rect x="270" y="114" width="40" height="40" fill="#e8d8a8" stroke="' + INK + '" stroke-width="1.8"/>', 6);
  s += pxSeq(2, 3, kFigure(150, 196, 0.42, { robe: "#5a8aa8", trim: "#2a4a60", hat: "cap", hatCol: "#2a4a60" }) + kFigure(250, 196, 0.42, { robe: "#a85a7a", trim: "#6a2a44", hat: "none", dir: -1 }) + kFigure(200, 200, 0.42, { robe: "#6a8a4a", trim: "#3a5a2a", hat: "cap", hatCol: "#3a5a2a" }) + pxLabel(334, 200, "1930s and 1940s", 11), 6);
  return s + kCap(cap);
}
function pxObserverPostSVG(cap) {
  let s = tpBg(cap, "#bcd0e0", "#8fae66") + kCloud(80, 50, 0.9) + kCloud(300, 40, 0.8) + '<path d="M0 160H400V210H0Z" fill="#8fae66"/>';
  s += pxSeq(0, 3, '<rect x="130" y="130" width="120" height="30" fill="#a8956a" stroke="' + INK + '" stroke-width="2.4"/><path d="M122 130H258L240 116H140Z" fill="#7a6a4a" stroke="' + INK + '" stroke-width="2.2"/><path d="M146 160V176M234 160V176" stroke="' + INK + '" stroke-width="4"/>' + kFigure(190, 150, 0.4, { robe: "#5a6a4a", trim: "#3a4a2a", hat: "cap", hatCol: "#3a4a2a", pose: "up" }), 6);
  [[300, 70, 1], [340, 96, 1], [270, 100, 1]].forEach(function (a, i) { s += pxSeq(1, 3, '<path d="M' + a[0] + " " + a[1] + "h22M" + (a[0] + 11) + " " + (a[1] - 10) + "v20M" + (a[0] + 6) + " " + (a[1] - 4) + "h10" + '" stroke="#33333f" stroke-width="3" stroke-linecap="round"/>', 4); });
  s += pxSeq(2, 3, pxLabel(130, 98, "About 30,000 volunteers", 11) + pxLabel(300, 182, "About 1,000 posts", 11), 4);
  return s + kCap(cap);
}
function pxFirstFleetSVG(cap) {
  let s = tpBg(cap, "#d4e3ee", "#4a86b8") + '<path d="M0 140Q50 132 100 140T200 140T300 140T400 140V210H0Z" fill="#4a86b8"/><path d="M0 160Q50 152 100 160T200 160T300 160T400 160V210H0Z" fill="#3a76a8"/>';
  function ship(x, y, sc) { return '<g transform="translate(' + x + " " + y + ") scale(" + sc + ')"><path d="M-46 0H46L36 16H-36Z" fill="#7a5030" stroke="' + INK + '" stroke-width="2.2"/><path d="M-14 0V-52M16 0V-44" stroke="' + INK + '" stroke-width="3"/><path d="M-14 -50Q-34 -32 -14 -12Z" fill="#f4eedc" stroke="' + INK + '" stroke-width="1.8"/><path d="M-14 -50Q6 -32 -14 -12Z" fill="#e8e0c8" stroke="' + INK + '" stroke-width="1.8"/><path d="M16 -42Q-2 -26 16 -10Z" fill="#f4eedc" stroke="' + INK + '" stroke-width="1.8"/><path d="M16 -42Q34 -26 16 -10Z" fill="#e8e0c8" stroke="' + INK + '" stroke-width="1.8"/></g>'; }
  s += pxSeq(0, 3, ship(110, 120, 1) + ship(250, 108, 1.1) + ship(340, 126, 0.8), 6);
  s += pxSeq(1, 3, pxLabel(110, 196, "Convicts: about 750 to 780", 11), 4);
  s += pxSeq(2, 3, pxLabel(300, 196, "Others: about 550", 11), 4);
  return s + kCap(cap);
}

function pxPatchAll5() {
  pxPatchBeat("his-baghdad", "A scholar at the House of Wisdom copies", function () { return pxScholarDeskSVG("A scholar's desk"); }, null);
  pxPatchBeat("his-baghdad", "In the evening the Banu Musa", function () { return pxMachinesSVG("Machines"); }, null);
  pxPatchBeat("his-russia", "Men who keep their beards must pay.", function () { return pxBeardTaxSVG("A tax"); }, null);
  pxPatchBeat("his-leisure", "Cinema was very popular in the 1930s", function () { return pxCinemaSVG("Going to the pictures"); }, null);
  pxPatchBeat("his-battleofbritain", "The Observer Corps watched the sky", function () { return pxObserverPostSVG("Observer Corps"); }, null);
  pxPatchBeat("his-crime", "The fleet carried convicts", function () { return pxFirstFleetSVG("First Fleet"); }, null);
}

// ================= Batch 6 (Build 71): geography pictures =================
function pxRockBlob(x, y, w, h, fill, inner) {
  return '<g><path d="M' + (x - w / 2) + " " + y + "Q" + (x - w / 2) + " " + (y - h) + " " + (x - w / 4) + " " + (y - h) + "H" + (x + w / 4) + "Q" + (x + w / 2) + " " + (y - h) + " " + (x + w / 2) + " " + y + 'Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="2.4"/>' + inner + "</g>";
}
function pxRockTypesSVG(cap) {
  let s = tpBg(cap, "#e6ebe0", "#b9c19a") + '<path d="M0 170H400V210H0Z" fill="#a9b488"/>';
  const ig = Array.from({ length: 14 }, function (_, i) { return '<path d="M' + (62 + (i * 13) % 52) + " " + (96 + (i * 7) % 56) + 'l5 -3l2 5l-5 3Z" fill="' + (i % 2 ? "#f4eedc" : "#33333f") + '"/>'; }).join("");
  s += pxSeq(0, 3, pxRockBlob(90, 170, 100, 90, "#8a8a92", ig) + pxLabel(90, 196, "Igneous", 12), 8);
  const sed = [0, 1, 2, 3].map(function (i) { return '<rect x="' + (200 - 46) + '" y="' + (96 + i * 18) + '" width="92" height="18" fill="' + ["#d9b878", "#c8a068", "#e0c488", "#bd9460"][i] + '" stroke="' + INK + '" stroke-width="1.4"/>'; }).join("");
  s += pxSeq(1, 3, sed + '<rect x="154" y="96" width="92" height="72" fill="none" stroke="' + INK + '" stroke-width="2.4"/>' + pxLabel(200, 196, "Sedimentary", 12), 8);
  const met = [0, 1, 2, 3, 4].map(function (i) { return '<path d="M' + (264 + i * 2) + " " + (170 - i * 2) + "Q" + (310) + " " + (96 + i * 14) + " " + (356 - i * 2) + " " + (170 - i * 2) + '" fill="none" stroke="' + ["#e8e0d0", "#a89a8a", "#f4eedc", "#8a7a6a", "#e0d4c0"][i] + '" stroke-width="7"/>'; }).join("");
  s += pxSeq(2, 3, '<path d="M262 170Q262 92 310 92Q358 92 358 170Z" fill="#c8bfae" stroke="' + INK + '" stroke-width="2.4"/>' + met + pxLabel(320, 196, "Metamorphic", 12), 8);
  return s + kCap(cap);
}
function pxSedLayersSVG(cap) {
  let s = tpBg(cap, "#dfe8ec", "#c8b078") + '<rect x="60" y="60" width="280" height="120" fill="#d9b878" stroke="' + INK + '" stroke-width="2.6"/>';
  [["#e8d4a0", 60, 24], ["#c8a068", 84, 28], ["#f0ead8", 112, 26], ["#bd9460", 138, 42]].forEach(function (l, i) { s += pxSeq(i, 4, '<rect x="62" y="' + l[1] + '" width="276" height="' + l[2] + '" fill="' + l[0] + '"/>', 6); });
  s += pxSeq(3, 4, '<path d="M240 126q8 -8 16 0q-8 8 -16 0Z" fill="#fbfbf4" stroke="' + INK + '" stroke-width="1.4"/><path d="M248 120v12" stroke="' + INK + '" stroke-width="1"/>' + pxLabel(120, 50, "Sandstone, limestone, chalk", 11), 4);
  return s + kCap(cap);
}
function pxCrystalsSVG(cap) {
  let s = tpBg(cap, "#e6ebe0", "#b9c19a");
  function slab(x, n, sz, seed) { let r = '<rect x="' + x + '" y="84" width="150" height="84" rx="8" fill="#6a6a74" stroke="' + INK + '" stroke-width="2.4"/>'; for (let i = 0; i < n; i++) { const cx = x + 14 + ((i * 37 + seed) % 120), cy = 96 + ((i * 23 + seed * 3) % 62); r += '<path d="M' + cx + " " + (cy - sz) + "l" + sz + " " + sz + "l-" + sz + " " + sz + "l-" + sz + ' -' + sz + 'Z" fill="' + (i % 2 ? "#f4eedc" : "#d8d8e0") + '" stroke="' + INK + '" stroke-width="1"/>'; } return r; }
  s += pxSeq(0, 2, slab(40, 26, 3, 7) + pxLabel(115, 194, "Small crystals", 12), 8);
  s += pxSeq(1, 2, slab(210, 5, 9, 11) + pxLabel(285, 194, "Large crystals", 12), 8);
  s += pxLabel(200, 62, "The rate of cooling decides crystal size", 12);
  return s + kCap(cap);
}
function pxEarthLayersSVG(cap) {
  let s = tpBg(cap, "#e9e6f0", "#d6d2e4") + '<circle cx="100" cy="128" r="84" fill="#c8761f" stroke="' + INK + '" stroke-width="2.6"/><circle cx="100" cy="128" r="70" fill="#d9542f" stroke="' + INK + '" stroke-width="2"/><circle cx="100" cy="128" r="40" fill="#f0a030" stroke="' + INK + '" stroke-width="2"/><circle cx="100" cy="128" r="20" fill="#fbe08a" stroke="' + INK + '" stroke-width="2"/><circle cx="100" cy="128" r="84" fill="none" stroke="#3a7a3a" stroke-width="5"/>';
  [["Crust", 177, 78], ["Mantle", 155, 108], ["Outer core", 130, 148], ["Inner core: solid iron, nickel", 100, 178]].forEach(function (l, i) { s += pxSeq(3 - i, 4, '<path d="M' + l[1] + " 128L205 " + l[2] + '" stroke="' + INK + '" stroke-width="1.4"/><circle cx="' + l[1] + '" cy="128" r="3" fill="' + INK + '"/>' + pxLabel(i === 3 ? 300 : 245, l[2], l[0], 11), 4); });
  return s + kCap(cap);
}
function pxVolcanoTypesSVG(cap) {
  let s = tpBg(cap, "#d8e2ea", "#a9b488") + '<path d="M0 176H400V210H0Z" fill="#8f9a70"/>';
  s += pxSeq(0, 2, '<path d="M40 176L112 70L130 70L196 176Z" fill="#6a5a4a" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/><path d="M112 70L121 56L130 70Z" fill="#c8432f"/><path d="M118 64Q112 40 122 24" stroke="#8a8a92" stroke-width="6" fill="none" stroke-linecap="round" opacity=".6"/>' + pxLabel(118, 198, "Composite: classic shape", 11), 8);
  s += pxSeq(1, 2, '<path d="M214 176Q300 112 386 176Z" fill="#6a5a4a" stroke="' + INK + '" stroke-width="2.6"/><path d="M286 126Q300 120 314 126Q300 132 286 126Z" fill="#c8432f"/>' + pxLabel(300, 198, "Shield: gently sloping", 11), 8);
  return s + kCap(cap);
}
function pxIceCrackSVG(cap) {
  let s = tpBg(cap, "#dbe6ee", "#9a9a92") + '<rect x="80" y="50" width="240" height="130" fill="#8a8a92" stroke="' + INK + '" stroke-width="2.6"/>';
  s += pxSeq(0, 2, '<path d="M200 50L190 90L210 120L196 160L202 180" stroke="#1d2b3a" stroke-width="5" fill="none" stroke-linejoin="round"/>' + '<path d="M200 90L190 90L210 120L200 120Z" fill="#cfe6f4" opacity=".9"/><path d="M198 124L210 124L200 156L196 156Z" fill="#cfe6f4" opacity=".9"/>' + pxLabel(330, 120, "Ice in the crack", 12), 6);
  s += pxSeq(1, 2, '<path d="M190 92H160M210 92H240" stroke="#c8432f" stroke-width="3" stroke-linecap="round"/><path d="M160 92l8 -5M160 92l8 5M240 92l-8 -5M240 92l-8 5" stroke="#c8432f" stroke-width="3" stroke-linecap="round"/>' + pxLabel(200, 198, "Ice forces the crack apart", 12), 6);
  return s + kCap(cap);
}
function pxAcidRainSVG(cap) {
  let s = tpBg(cap, "#c8d2dc", "#8a8a92") + kCloud(200, 56, 1.1) + '<path d="M0 160H400V210H0Z" fill="#7a7a82"/><path d="M130 160Q150 112 200 108Q250 112 270 160Z" fill="#9a9aa2" stroke="' + INK + '" stroke-width="2.4"/>';
  s += pxSeq(0, 2, [150, 180, 210, 240].map(function (x) { return '<path d="M' + x + " 86v22M" + (x + 12) + " 92v20" + '" stroke="#4a8ac8" stroke-width="3" stroke-linecap="round"/>'; }).join("") + pxLabel(330, 96, "Acid in rain", 12), 6);
  s += pxSeq(1, 2, '<path d="M176 130l6 6l-4 6M214 124l-5 7l5 6M236 138l7 3" stroke="#6a6a72" stroke-width="2" fill="none"/>' + pxLabel(200, 186, "Slowly breaks up the rock", 12), 6);
  return s + kCap(cap);
}
function pxRootsSVG(cap) {
  let s = tpBg(cap, "#dfe8ec", "#8a8a92") + '<rect x="0" y="120" width="400" height="90" fill="#8a8a92"/><path d="M0 120H400" stroke="' + INK + '" stroke-width="2"/>';
  s += pxSeq(0, 2, kTree(120, 124, 1) + '<path d="M120 124Q112 150 96 172M120 124Q128 154 150 176M120 124V168" stroke="#6b4a2f" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M94 172l-8 8M150 176l8 8" stroke="' + INK + '" stroke-width="2"/>' + pxLabel(120, 198, "Roots in rock", 12), 6);
  s += pxSeq(1, 2, '<ellipse cx="300" cy="150" rx="40" ry="14" fill="#3a3028" stroke="' + INK + '" stroke-width="2"/><path d="M262 150Q250 120 280 108" stroke="#3a3028" stroke-width="3" fill="none" stroke-dasharray="4 3"/><ellipse cx="270" cy="112" rx="10" ry="7" fill="#b5835a" stroke="' + INK + '" stroke-width="1.8"/><circle cx="264" cy="109" r="1.6" fill="' + INK + '"/>' + pxLabel(300, 198, "Burrowing animals", 12), 6);
  return s + kCap(cap);
}
function pxHardSoftSVG(cap) {
  let s = tpBg(cap, "#d4e3ee", "#4a86b8") + '<path d="M0 150Q100 142 200 150T400 150V210H0Z" fill="#4a86b8"/>';
  s += pxSeq(0, 2, '<path d="M20 150V80Q40 70 130 70V150Z" fill="#a89a8a" stroke="' + INK + '" stroke-width="2.6"/><path d="M20 90H130M20 110H130M20 130H130" stroke="#7a6a5a" stroke-width="1.4"/>' + pxLabel(92, 196, "Hard rock: erodes slower", 11), 8);
  s += pxSeq(1, 2, '<path d="M330 150V100Q330 80 390 78V150Z" fill="#d9b878" stroke="' + INK + '" stroke-width="2.6"/><path d="M130 150Q200 150 330 150" stroke="#d9b878" stroke-width="2"/><path d="M130 70L130 150L150 150L150 120Q200 150 250 140L330 150V100" fill="none"/><path d="M130 86Q160 120 200 134Q250 150 300 150L330 150L330 100Q300 96 290 112Q250 130 210 118Q170 104 150 80Z" fill="#d9b878" stroke="' + INK + '" stroke-width="2.2"/>' + pxLabel(280, 196, "Soft rock: erodes faster", 11), 8);
  return s + kCap(cap);
}
function pxFoldMountainsSVG(cap) {
  let s = tpBg(cap, "#d8e6f0", "#a9b488") + '<path d="M0 176H400V210H0Z" fill="#8f9a70"/>';
  [[60, 100, "Himalayas"], [150, 120, "Andes"], [240, 134, "Rockies"], [330, 128, "Alps"]].forEach(function (m, i) { s += pxSeq(i, 4, '<path d="M' + (m[0] - 56) + " 176L" + m[0] + " " + m[1] + "L" + (m[0] + 56) + ' 176Z" fill="#8a8e98" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/><path d="M' + (m[0] - 14) + " " + (m[1] + 22) + "L" + m[0] + " " + m[1] + "L" + (m[0] + 14) + " " + (m[1] + 22) + 'Q' + m[0] + " " + (m[1] + 14) + " " + (m[0] - 14) + " " + (m[1] + 22) + 'Z" fill="#fbfbf4"/>' + pxLabel(m[0], 198, m[2], 11), 8); });
  return s + kCap(cap);
}
function pxCoalLayersSVG(cap) {
  let s = tpBg(cap, "#dfe8ec", "#8a6f4a") + '<rect x="0" y="70" width="400" height="140" fill="#9a8a6a"/><path d="M0 70H400" stroke="' + INK + '" stroke-width="2"/><rect x="0" y="40" width="400" height="30" fill="#8fae66"/>';
  s += pxSeq(0, 2, '<path d="M0 134Q100 120 200 134T400 134V152Q300 166 200 152T0 152Z" fill="#2a2a32" stroke="' + INK + '" stroke-width="2"/>' + pxLabel(90, 124, "Coal: from plants", 12), 6);
  s += pxSeq(1, 2, '<path d="M250 96Q290 80 330 96Q330 118 290 120Q252 118 250 96Z" fill="#c8761f" opacity=".85" stroke="' + INK + '" stroke-width="2"/>' + pxLabel(290, 80, "Oil and gas", 12), 6);
  return s + kCap(cap);
}

function pxPatchAll6() {
  pxPatchBeat("geo-rockcycle", "There are three types of rock", function () { return pxRockTypesSVG("Three types"); }, null);
  pxPatchBeat("geo-rockcycle", "Sedimentary rocks form from sediments.", function () { return pxSedLayersSVG("Sedimentary"); }, null);
  pxPatchBeat("geo-rockcycle", "Some substances form crystals", function () { return pxCrystalsSVG("Crystals"); }, null);
  pxPatchBeat("geo-volcanoes", "The inner core is at the very centre.", function () { return pxEarthLayersSVG("The centre"); }, null);
  pxPatchBeat("geo-volcanoes", "There are two main types of volcano.", function () { return pxVolcanoTypesSVG("Two types"); }, null);
  pxPatchBeat("geo-weathering", "Physical weathering breaks rock", function () { return pxIceCrackSVG("Physical"); }, null);
  pxPatchBeat("geo-weathering", "Chemical weathering happens when", function () { return pxAcidRainSVG("Chemical"); }, null);
  pxPatchBeat("geo-weathering", "Biological weathering happens when", function () { return pxRootsSVG("Biological"); }, null);
  pxPatchBeat("geo-coasts", "Coasts often have both hard rock", function () { return pxHardSoftSVG("Two rocks"); }, null);
  pxPatchBeat("geo-rivers", "Fold mountains include the Himalayas", function () { return pxFoldMountainsSVG("Fold mountains"); }, null);
  pxPatchBeat("geo-resources", "Coal, crude oil and natural gas all form", function () { return pxCoalLayersSVG("Underground"); }, null);
}

// ================= Batch 7 (Build 72): coasts =================
function pxStageShape(x, type) {
  const base = '<path d="M' + (x - 38) + ' 160V150H' + (x + 38) + 'V160Z" fill="#a89a8a" stroke="' + INK + '" stroke-width="2"/>';
  const f = "#b5a692", st = 'stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"';
  if (type === "headland") return '<path d="M' + (x - 36) + " 152V84Q" + (x - 36) + " 74 " + (x - 24) + " 74H" + (x + 24) + "Q" + (x + 36) + " 74 " + (x + 36) + " 84V152Z" + '" fill="' + f + '" ' + st + "/>";
  if (type === "crack") return '<path d="M' + (x - 36) + " 152V84Q" + (x - 36) + " 74 " + (x - 24) + " 74H" + (x + 24) + "Q" + (x + 36) + " 74 " + (x + 36) + " 84V152Z" + '" fill="' + f + '" ' + st + '/><path d="M' + (x - 36) + " 130L" + (x - 14) + " 128L" + (x - 22) + " 122L" + (x + 2) + " 120" + '" stroke="#1d2b3a" stroke-width="3" fill="none" stroke-linejoin="round"/>';
  if (type === "cave") return '<path d="M' + (x - 36) + " 152V84Q" + (x - 36) + " 74 " + (x - 24) + " 74H" + (x + 24) + "Q" + (x + 36) + " 74 " + (x + 36) + " 84V152Z" + '" fill="' + f + '" ' + st + '/><path d="M' + (x - 36) + " 152V132Q" + (x - 20) + " 122 " + (x - 6) + ' 134V152Z" fill="#2a2520"/>';
  if (type === "arch") return '<path d="M' + (x - 36) + " 152V84Q" + (x - 36) + " 74 " + (x - 24) + " 74H" + (x + 24) + "Q" + (x + 36) + " 74 " + (x + 36) + " 84V152H" + (x + 14) + "V126Q" + x + " 108 " + (x - 14) + " 126V152Z" + '" fill="' + f + '" ' + st + "/>";
  if (type === "stack") return '<path d="M' + (x - 14) + " 152V88Q" + (x - 14) + " 78 " + (x - 6) + " 78H" + (x + 6) + "Q" + (x + 14) + " 78 " + (x + 14) + " 88V152Z" + '" fill="' + f + '" ' + st + "/>";
  return '<path d="M' + (x - 16) + " 152V138Q" + (x - 16) + " 130 " + (x - 8) + " 130H" + (x + 8) + "Q" + (x + 16) + " 130 " + (x + 16) + " 138V152Z" + '" fill="' + f + '" ' + st + "/>";
}
function pxCoastStagesSVG(cap, stages) {
  const names = { headland: "Headland", crack: "Crack widens", cave: "Cave", arch: "Arch", stack: "Stack", stump: "Stump" };
  let s = tpBg(cap, "#d4e3ee", "#4a86b8") + '<path d="M0 150Q100 144 200 150T400 150V210H0Z" fill="#4a86b8"/>';
  const xs = stages.length === 2 ? [120, 280] : [70, 200, 330];
  stages.forEach(function (t, i) {
    s += pxSeq(i, stages.length, pxStageShape(xs[i], t) + pxLabel(xs[i], 190, names[t], 12), 8);
    if (i) s += pxSeq(i, stages.length, '<path d="M' + (xs[i] - (xs[i] - xs[i - 1]) / 2 - 14) + ' 118h28M' + (xs[i] - (xs[i] - xs[i - 1]) / 2 + 8) + ' 112l8 6l-8 6" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>', 4);
  });
  return s + kCap(cap);
}
function pxHydraulicSVG(cap) {
  let s = tpBg(cap, "#d4e3ee", "#4a86b8") + '<path d="M0 150Q100 144 200 150T400 150V210H0Z" fill="#4a86b8"/><path d="M250 56H370V160H250Z" fill="#b5a692" stroke="' + INK + '" stroke-width="2.6"/><path d="M250 124L290 120L284 116L320 112" stroke="#1d2b3a" stroke-width="3" fill="none"/>';
  s += pxSeq(0, 3, '<path d="M60 150Q110 90 180 118Q226 128 250 124V150Z" fill="#6aa0d8" stroke="' + INK + '" stroke-width="2.2"/>' + pxLabel(130, 82, "Wave hits cliff", 12), 6);
  s += pxSeq(1, 3, '<path d="M262 124h22M262 130h22" stroke="#fbfbf4" stroke-width="3" stroke-dasharray="3 4"/>' + pxLabel(318, 44, "Air squeezed into crack", 11), 6);
  s += pxSeq(2, 3, '<path d="M316 112l8 -8l6 10l8 -6" stroke="#c8432f" stroke-width="3" fill="none"/>' + pxLabel(310, 190, "Rock breaks over time", 11), 6);
  return s + kCap(cap);
}
function pxAttritionSolutionSVG(cap) {
  let s = tpBg(cap, "#dce8ee", "#c9b98f");
  s += pxSeq(0, 2, '<rect x="30" y="80" width="160" height="94" rx="10" fill="#6aa0d8" opacity=".5" stroke="' + INK + '" stroke-width="2.4"/><circle cx="90" cy="124" r="16" fill="#a89a8a" stroke="' + INK + '" stroke-width="2"/><circle cx="126" cy="130" r="14" fill="#b5a692" stroke="' + INK + '" stroke-width="2"/><path d="M70 100l10 12M146 104l-10 14" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/>' + pxLabel(110, 196, "Attrition", 11), 8);
  s += pxSeq(1, 2, '<rect x="210" y="80" width="160" height="94" rx="10" fill="#6aa0d8" opacity=".5" stroke="' + INK + '" stroke-width="2.4"/><path d="M270 156V132Q270 120 290 120T310 132V156Z" fill="#e8e0d0" stroke="' + INK + '" stroke-width="2"/><circle cx="326" cy="124" r="2.5" fill="#fbfbf4"/><circle cx="334" cy="134" r="2" fill="#fbfbf4"/><circle cx="322" cy="144" r="2" fill="#fbfbf4"/>' + pxLabel(290, 196, "Solution", 11), 8);
  return s + kCap(cap);
}
function pxPatchAll7() {
  pxPatchBeat("geo-coasts", "Waves attack a crack and widen it.", function () { return pxCoastStagesSVG("Crack to cave", ["headland", "crack", "cave"]); }, null);
  pxPatchBeat("geo-coasts", "A cave that breaks through the headland", function () { return pxCoastStagesSVG("Cave, arch, stack", ["cave", "arch", "stack"]); }, null);
  pxPatchBeat("geo-coasts", "A stack keeps eroding.", function () { return pxCoastStagesSVG("Stack to stump", ["stack", "stump"]); }, null);
  pxPatchBeat("geo-coasts", "Hydraulic power means waves compress air", function () { return pxHydraulicSVG("Hydraulic power"); }, null);
  pxPatchBeat("geo-coasts", "Attrition is rocks knocking", function () { return pxAttritionSolutionSVG("More types"); }, null);
}

// ---- Batch 7b: rivers ----
function pxRiverRocksSVG(cap) {
  let s = tpBg(cap, "#d9e8ef", "#8fb87a") + '<path d="M0 96L400 150V210H0Z" fill="#6aa0d8" stroke="' + INK + '" stroke-width="2.2"/>';
  const rocks = [[50, 100, 22], [130, 116, 14], [215, 134, 8], [300, 150, 4], [360, 158, 2.5]];
  rocks.forEach(function (r, i) {
    s += pxSeq(i, 5, '<circle cx="' + r[0] + '" cy="' + (r[1] + 6) + '" r="' + r[2] + '" fill="#a89a8a" stroke="' + INK + '" stroke-width="2"/>', 6);
  });
  s += pxLabel(84, 190, "Big rocks near the source", 11) + pxLabel(316, 190, "Small pieces near the mouth", 11);
  return s + kCap(cap);
}
function pxRiverGrowSVG(cap) {
  let s = tpBg(cap, "#d9e8ef", "#8fb87a");
  const sec = [[68, 12, 14], [200, 30, 28], [332, 52, 44]], nm = ["Source: small", "Downstream", "Mouth: widest"];
  sec.forEach(function (c, i) {
    const x = c[0], w = c[1], d = c[2];
    s += pxSeq(i, 3, '<path d="M' + (x - 60) + ' 90H' + (x + 60) + 'V140H' + (x - 60) + 'Z" fill="#8a6b4a" stroke="' + INK + '" stroke-width="2"/><path d="M' + (x - w) + ' 90H' + (x + w) + 'V' + (90 + d) + 'Q' + x + " " + (90 + d + 8) + " " + (x - w) + " " + (90 + d) + 'Z" fill="#6aa0d8" stroke="' + INK + '" stroke-width="2"/>' + pxLabel(x, 168, nm[i], 11), 8);
  });
  return s + kCap(cap);
}
function pxPatchAll7b() {
  pxPatchBeat("geo-rivers", "The river gets wider and deeper as it flows downstream.", function () { return pxRiverGrowSVG("Wider and deeper"); }, null);
  pxPatchBeat("geo-rivers", "The rocks in the river usually get smaller", function () { return pxRiverRocksSVG("Rocks get smaller"); }, null);
}

// ================= Batch 8 (Build 73): rocks, poles, biomes =================
function pxSample(x, y, w, h, fill, inner, name) {
  return pxRockBlob(x, y, w, h, fill, inner) + pxLabel(x, y + 24, name, 12);
}
function pxDots(x0, y0, w, h, n, cols, seed, r) {
  let s = "";
  for (let i = 0; i < n; i++) s += '<circle cx="' + (x0 + 6 + ((i * 37 + seed * 11) % (w - 12))) + '" cy="' + (y0 + 6 + ((i * 23 + seed * 7) % (h - 12))) + '" r="' + (r || 2.4) + '" fill="' + cols[i % cols.length] + '"/>';
  return s;
}
function pxIgneousExSVG(cap) {
  let s = tpBg(cap, "#e6ebe0", "#b9c19a");
  s += pxSeq(0, 3, pxSample(80, 160, 96, 76, "#3a3a44", pxDots(32, 90, 96, 70, 8, ["#555562"], 2, 2), "Basalt"), 8);
  s += pxSeq(1, 3, pxSample(200, 160, 96, 76, "#c9b9b0", pxDots(152, 90, 96, 70, 30, ["#3a3a44", "#fbf4ea", "#b5736a"], 3, 2.6), "Granite"), 8);
  s += pxSeq(2, 3, pxSample(320, 160, 96, 76, "#15151c", '<path d="M296 112Q312 98 330 108" stroke="#8fa0c8" stroke-width="3" fill="none" stroke-linecap="round"/>', "Obsidian"), 8);
  return s + kCap(cap);
}
function pxSedimentaryExSVG(cap) {
  let s = tpBg(cap, "#e6ebe0", "#b9c19a");
  const bands = function (x, cols) { return cols.map(function (c, i) { return '<rect x="' + (x - 48) + '" y="' + (94 + i * 16) + '" width="96" height="16" fill="' + c + '"/>'; }).join(""); };
  s += pxSeq(0, 3, pxSample(80, 160, 96, 76, "#d9b878", bands(80, ["#d9b878", "#c8a068", "#e0c488", "#bd9460"]) + pxDots(32, 94, 96, 64, 14, ["#a07c4c"], 1, 1.5), "Sandstone"), 8);
  s += pxSeq(1, 3, pxSample(200, 160, 96, 76, "#cfcab8", '<path d="M170 120l16 4M210 108l18 6M186 140l14-3M222 136l12 4" stroke="#8f8a78" stroke-width="2"/>', "Limestone"), 8);
  s += pxSeq(2, 3, pxSample(320, 160, 96, 76, "#f4f1e8", '<path d="M292 120h28M310 138h30" stroke="#d6d0bd" stroke-width="2"/>', "Chalk"), 8);
  return s + kCap(cap);
}
function pxSedClueSVG(cap) {
  let s = tpBg(cap, "#e6ebe0", "#b9c19a");
  s += pxSeq(0, 2, pxRockBlob(110, 166, 150, 96, "#d9b878", '<path d="M78 120q10-14 24 0q-10 10-24 0ZM126 134q10-14 24 0q-10 10-24 0Z" fill="#f4f1e8" stroke="' + INK + '" stroke-width="1.6"/><path d="M92 124l10-4M138 138l10-4" stroke="' + INK + '" stroke-width="1.4"/>') + pxLabel(110, 190, "Shell pieces", 12), 8);
  s += pxSeq(1, 2, pxRockBlob(290, 166, 150, 96, "#c8a068", ["#8a7a68", "#b5a692", "#6f655a", "#a89a8a", "#8a7a68"].map(function (c, i) { return '<circle cx="' + (250 + (i * 26) % 80) + '" cy="' + (126 + (i * 17) % 30) + '" r="' + (8 + i % 3 * 3) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="1.6"/>'; }).join("")) + pxLabel(290, 190, "Pebbles cemented together", 12), 8);
  return s + kCap(cap);
}
function pxCrystalDirSVG(cap, aligned, name, fill) {
  let s = tpBg(cap, "#e6ebe0", "#b9c19a") + '<rect x="110" y="70" width="180" height="96" rx="10" fill="' + fill + '" stroke="' + INK + '" stroke-width="2.6"/>';
  for (let i = 0; i < 18; i++) {
    const cx = 126 + (i % 6) * 30, cy = 90 + Math.floor(i / 6) * 28, a = aligned ? 20 : (i * 67) % 180;
    s += pxSeq(i % 3, 3, '<rect x="' + (cx - 9) + '" y="' + (cy - 3) + '" width="18" height="6" rx="2" fill="#fbf4ea" stroke="' + INK + '" stroke-width="1.2" transform="rotate(' + a + " " + cx + " " + cy + ')"/>', 4);
  }
  return s + pxLabel(200, 192, name, 12) + kCap(cap);
}
function pxPolesSVG(cap) {
  let s = tpBg(cap, "#dde8f0", "#c9d6de");
  s += pxSeq(0, 2, '<circle cx="110" cy="116" r="66" fill="#8fb87a" stroke="' + INK + '" stroke-width="2.4"/><circle cx="110" cy="116" r="38" fill="#6aa0d8" stroke="' + INK + '" stroke-width="2.4"/>' + pxLabel(110, 200, "Arctic: ocean", 11), 8);
  s += pxSeq(1, 2, '<circle cx="290" cy="116" r="66" fill="#6aa0d8" stroke="' + INK + '" stroke-width="2.4"/><circle cx="290" cy="116" r="38" fill="#f4f6f8" stroke="' + INK + '" stroke-width="2.4"/>' + pxLabel(290, 200, "Antarctica: land", 11), 8);
  return s + kCap(cap);
}
function pxBeltSVG(cap) {
  let s = tpBg(cap, "#d8e6ee", "#b9c19a") + '<rect x="0" y="96" width="140" height="114" fill="#e6c98a"/><rect x="140" y="96" width="120" height="114" fill="#c9c870"/><rect x="260" y="96" width="140" height="114" fill="#4d9a58"/>';
  s += pxSeq(0, 3, '<path d="M0 176Q50 130 110 176Z" fill="#d9b878" stroke="#8f7a3a" stroke-width="2.4"/>' + pxLabel(70, 192, "Desert", 12), 8);
  s += pxSeq(1, 3, kTree(170, 172, 1.5, "acacia") + kTree(225, 176, 1.1, "acacia") + pxLabel(200, 198, "Savannah", 12), 8);
  s += pxSeq(2, 3, kTree(290, 176, 1.8, "round") + kTree(335, 178, 1.8, "round") + kTree(376, 174, 1.6, "round") + pxLabel(330, 198, "Rainforest", 12), 8);
  return s + kCap(cap);
}
function pxForestLayersSVG(cap, hi) {
  let s = tpBg(cap, "#d8e6ee", "#2f5a34") + '<rect x="0" y="176" width="400" height="34" fill="#4a3a28"/>';
  const em = function (x) { return '<rect x="' + (x - 4) + '" y="84" width="8" height="94" fill="#6b4f35"/><circle cx="' + x + '" cy="80" r="26" fill="#4d8a4a" stroke="' + INK + '" stroke-width="2.4"/>'; };
  s += pxSeq(0, 3, em(100) + em(300), 6);
  s += pxSeq(1, 3, '<ellipse cx="200" cy="124" rx="196" ry="16" fill="#3f8a4a" stroke="' + INK + '" stroke-width="2"/>', 6);
  s += pxSeq(2, 3, kTree(50, 176, .9, "round") + kTree(200, 176, .8, "round") + kTree(350, 176, .9, "round") + '<path d="M130 172l6-6l6 6M270 172l6-6l6 6" stroke="#6b4f35" stroke-width="3" fill="none"/>', 6);
  s += hi ? pxLabel(125, 150, "Understory", 11) : pxLabel(200, 70, "Emergent: up to 60 m", 11);
  if (hi) s += pxLabel(200, 198, "Floor: dark, decaying", 11);
  return s + kCap(cap);
}
function pxTundraDesertSVG(cap) {
  let s = tpBg(cap, "#e8dcc0", "#e6c98a") + '<rect x="200" y="0" width="200" height="210" fill="#dde8f0"/><rect x="200" y="132" width="200" height="14" fill="#f4f6f8"/><rect x="200" y="146" width="200" height="64" fill="#9bb4c8"/>';
  s += pxSeq(0, 2, '<path d="M60 170V130M60 150h-12v-14M60 144h12v-10" stroke="#3f8a4a" stroke-width="6" stroke-linecap="round" fill="none"/><circle cx="60" cy="64" r="16" fill="#f0b429"/>' + pxLabel(100, 196, "Desert: little water", 12), 8);
  s += pxSeq(1, 2, '<ellipse cx="245" cy="131" rx="10" ry="6" fill="#6b8a4a"/><ellipse cx="305" cy="131" rx="12" ry="7" fill="#6b8a4a"/><ellipse cx="360" cy="131" rx="9" ry="5" fill="#6b8a4a"/>' + pxLabel(300, 176, "Tundra: frozen soil", 12), 8);
  return s + kCap(cap);
}
function pxCoastInlandSVG(cap) {
  let s = tpBg(cap, "#d8e6ee", "#b9c19a") + '<path d="M0 120H170Q200 150 170 210H0Z" fill="#6aa0d8"/><path d="M170 120H400V210H170Q200 150 170 120Z" fill="#a9b488"/>';
  s += pxSeq(0, 2, '<rect x="100" y="84" width="12" height="40" rx="6" fill="#fbfbf4" stroke="' + INK + '" stroke-width="2"/><rect x="104" y="100" width="4" height="22" fill="#c8432f"/>' + pxLabel(96, 196, "Coast: warmer winters", 11), 8);
  s += pxSeq(1, 2, '<rect x="300" y="84" width="12" height="40" rx="6" fill="#fbfbf4" stroke="' + INK + '" stroke-width="2"/><rect x="304" y="112" width="4" height="10" fill="#2f5fd0"/>' + pxLabel(310, 196, "Inland: colder winters", 11), 8);
  return s + kCap(cap);
}
function pxPatchAll8() {
  pxPatchBeat("geo-rockcycle", "Igneous rocks are volcanic rocks. Basalt", function () { return pxIgneousExSVG("Igneous examples"); }, null);
  pxPatchBeat("geo-rockcycle", "Sedimentary rocks form from sediments. Sandstone", function () { return pxSedimentaryExSVG("Sedimentary examples"); }, null);
  pxPatchBeat("geo-rockcycle", "They may also contain fragments of shell", function () { return pxSedClueSVG("Sedimentary clues"); }, null);
  pxPatchBeat("geo-rockcycle", "Igneous rocks contain crystals that point", function () { return pxCrystalDirSVG("Igneous clue", false, "Crystals point every way", "#6a6a74"); }, null);
  pxPatchBeat("geo-rockcycle", "Metamorphic rocks contain crystals that mostly line up", function () { return pxCrystalDirSVG("Metamorphic clue", true, "Crystals mostly line up", "#8e8a98"); }, null);
  pxPatchBeat("geo-latlong", "The Arctic is an ocean surrounded by land", function () { return pxPolesSVG("Opposite shapes"); }, null);
  pxPatchBeat("geo-biomes", "Tropical forests are common in equatorial countries", function () { return pxBeltSVG("Desert, savannah, rainforest"); }, null);
  pxPatchBeat("geo-amazon", "Emergent trees can be as tall as 60 metres", function () { return pxForestLayersSVG("Emergent layer", false); }, null);
  pxPatchBeat("geo-amazon", "Below are smaller trees and shrubs", function () { return pxForestLayersSVG("Lower layers", true); }, null);
  pxPatchBeat("geo-biomes", "In the desert life is adapted to a lack of water.", function () { return pxTundraDesertSVG("Two hard places"); }, null);
  pxPatchBeat("geo-climate", "Coasts tend to have warmer winters", function () { return pxCoastInlandSVG("Coast and inland"); }, null);
}

// ================= Batch 9 (Build 74): fossils, coal, plates, features =================
function pxTwo(cap, bg, left, right, ll, rl) {
  return tpBg(cap, bg[0], bg[1]) + pxSeq(0, 2, left + pxLabel(110, 196, ll, 12), 8) + '<path d="M196 118h26M214 110l10 8l-10 8" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>' + pxSeq(1, 2, right + pxLabel(290, 196, rl, 12), 8) + kCap(cap);
}
function pxBug(x, y, s) { return '<g transform="translate(' + x + "," + y + ") scale(" + s + ')"><ellipse cx="0" cy="0" rx="7" ry="4" fill="#3a2a1a"/><circle cx="-8" cy="0" r="3" fill="#3a2a1a"/><path d="M-3 -3l-3 -6M2 -3l0 -6M5 -3l3 -5M-3 3l-3 6M2 3l0 6M5 3l3 5" stroke="#3a2a1a" stroke-width="1.2"/></g>'; }
function pxAmberSVG(cap) {
  return pxTwo(cap, ["#d8e6ee", "#8fb87a"], '<rect x="86" y="70" width="46" height="106" fill="#6b4a2f" stroke="' + INK + '" stroke-width="2.4"/><path d="M132 110q16 4 10 24q-8 14-10 -2Z" fill="#e0902f" stroke="' + INK + '" stroke-width="2"/>', '<path d="M240 150q0-50 50-50t50 50q-6 24-50 24t-50-24Z" fill="#e0902f" stroke="' + INK + '" stroke-width="2.6"/><path d="M262 120q14-10 30-6" stroke="#fbe4b0" stroke-width="4" fill="none" stroke-linecap="round"/>' + pxBug(296, 142, 1.6), "Tree resin", "Amber");
}
function pxResinInsectSVG(cap) {
  return pxTwo(cap, ["#d8e6ee", "#8fb87a"], '<rect x="74" y="60" width="50" height="116" fill="#6b4a2f" stroke="' + INK + '" stroke-width="2.4"/><path d="M124 100q30 0 24 30q-6 22-24 16Z" fill="#e0902f" opacity=".85" stroke="' + INK + '" stroke-width="2"/>' + pxBug(132, 124, 1.3), '<rect x="254" y="60" width="50" height="116" fill="#6b4a2f" stroke="' + INK + '" stroke-width="2.4"/><path d="M304 100q30 0 24 30q-6 22-24 16Z" fill="#c8761f" stroke="' + INK + '" stroke-width="2.6"/>' + pxBug(312, 124, 1.3), "Insect in resin", "Resin hardens");
}
function pxShellBuriedSVG(cap) {
  const shell = '<path d="M-14 6q0-20 14-20t14 20Z" fill="#f4f1e8" stroke="' + INK + '" stroke-width="2"/><path d="M0 -14v20M-7 -11l2 17M7 -11l-2 17" stroke="' + INK + '" stroke-width="1.2"/>';
  const seabed = '<rect x="30" y="140" width="150" height="30" fill="#c9b98f"/>';
  const left = '<rect x="30" y="70" width="150" height="70" fill="#6aa0d8" opacity=".6"/>' + seabed + '<g transform="translate(105,138)">' + shell + "</g>";
  const right = '<rect x="228" y="70" width="142" height="30" fill="#6aa0d8" opacity=".6"/><rect x="228" y="100" width="142" height="22" fill="#b79f6e"/><rect x="228" y="122" width="142" height="22" fill="#c9b98f"/><rect x="228" y="144" width="142" height="26" fill="#a9916a"/><g transform="translate(299,148)">' + shell + "</g>";
  return pxTwo(cap, ["#e6ebe0", "#b9c19a"], left, right, "Shell buried", "Sediment and minerals");
}
function pxLeafMudSVG(cap) {
  const leaf = function (x, y, c) { return '<path d="M' + (x - 30) + " " + y + "Q" + x + " " + (y - 26) + " " + (x + 30) + " " + y + "Q" + x + " " + (y + 26) + " " + (x - 30) + " " + y + 'Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/><path d="M' + (x - 30) + " " + y + "H" + (x + 30) + '" stroke="' + INK + '" stroke-width="1.4"/>'; };
  return pxTwo(cap, ["#e6ebe0", "#b9c19a"], '<rect x="40" y="120" width="130" height="50" rx="8" fill="#7a5a3a" stroke="' + INK + '" stroke-width="2.4"/>' + leaf(110, 118, "#4d8a4a"), '<rect x="236" y="120" width="130" height="50" rx="8" fill="#8f6f4f" stroke="' + INK + '" stroke-width="2.4"/><path d="M270 134Q300 112 330 134Q300 156 270 134Z" fill="none" stroke="#5a3f27" stroke-width="3"/><path d="M270 134H330" stroke="#5a3f27" stroke-width="2"/>', "Leaf in mud", "Mud sets");
}
function pxImprintsSVG(cap) {
  let s = tpBg(cap, "#e6ebe0", "#b9c19a") + '<rect x="40" y="70" width="320" height="100" rx="14" fill="#b5a692" stroke="' + INK + '" stroke-width="2.6"/>';
  s += pxSeq(0, 3, '<path d="M86 140q0-30 24-30t24 30Z" fill="none" stroke="#6f655a" stroke-width="3"/><path d="M110 110v30M98 114l4 26M122 114l-4 26" stroke="#6f655a" stroke-width="2"/>' + pxLabel(110, 190, "Shells", 12), 8);
  s += pxSeq(1, 3, '<path d="M170 140Q200 100 230 140Q200 170 170 140Z" fill="none" stroke="#6f655a" stroke-width="3"/><path d="M170 140H230" stroke="#6f655a" stroke-width="2"/>' + pxLabel(200, 190, "Leaves", 12), 8);
  s += pxSeq(2, 3, '<path d="M270 118l50 38" stroke="#6f655a" stroke-width="7" stroke-linecap="round"/><circle cx="266" cy="114" r="7" fill="none" stroke="#6f655a" stroke-width="3"/><circle cx="324" cy="160" r="7" fill="none" stroke="#6f655a" stroke-width="3"/>' + pxLabel(295, 190, "Bones", 12), 8);
  return s + kCap(cap);
}
function pxFossilsMixSVG(cap) {
  let s = tpBg(cap, "#e6ebe0", "#b9c19a") + '<rect x="40" y="70" width="320" height="100" rx="14" fill="#b5a692" stroke="' + INK + '" stroke-width="2.6"/><path d="M40 108H360M40 140H360" stroke="#a09078" stroke-width="2"/>';
  s += pxSeq(0, 3, '<path d="M86 140q0-30 24-30t24 30Z" fill="#f4f1e8" stroke="' + INK + '" stroke-width="2"/><path d="M110 110v30M98 114l4 26M122 114l-4 26" stroke="' + INK + '" stroke-width="1.4"/>' + pxLabel(110, 190, "Shell", 11), 8);
  s += pxSeq(1, 3, '<path d="M200 156V96" stroke="#3f6a3a" stroke-width="4"/><path d="M200 106l-18 8M200 106l18 8M200 122l-22 10M200 122l22 10M200 138l-24 12M200 138l24 12" stroke="#3f6a3a" stroke-width="4" stroke-linecap="round"/>' + pxLabel(200, 190, "Fern: a plant", 11), 8);
  s += pxSeq(2, 3, '<path d="M262 130h58M262 130l-8-8M262 130l-8 8M320 130l8-8M320 130l8 8" stroke="#f4f1e8" stroke-width="6" stroke-linecap="round"/>' + pxLabel(292, 190, "Bone", 11), 8);
  return s + kCap(cap);
}
function pxWeatherBreakSVG(cap) {
  const rock = '<path d="M-36 24Q-40 -30 -14 -34H14Q40 -30 36 24Z" fill="#a89a8a" stroke="' + INK + '" stroke-width="2.4"/>';
  let s = tpBg(cap, "#d8e6ee", "#a9b488");
  s += pxSeq(0, 3, '<g transform="translate(70,130) scale(1.1)">' + rock + "</g>" + pxLabel(70, 190, "Rock", 12), 8);
  s += pxSeq(1, 3, '<g transform="translate(200,130) scale(1.1)">' + rock + '<path d="M-6 -34L2 -10L-8 4L4 24" stroke="' + INK + '" stroke-width="2.6" fill="none"/></g>' + pxLabel(200, 190, "Weathering", 12), 8);
  s += pxSeq(2, 3, [[300, 150, 12], [322, 156, 9], [345, 150, 14], [312, 138, 7], [336, 138, 8], [358, 158, 6]].map(function (r) { return '<circle cx="' + r[0] + '" cy="' + r[1] + '" r="' + r[2] + '" fill="#a89a8a" stroke="' + INK + '" stroke-width="2"/>'; }).join("") + pxLabel(330, 190, "Small pieces", 12), 8);
  return s + kCap(cap);
}
function pxCoalFormSVG(cap) {
  let s = tpBg(cap, "#e6ebe0", "#b9c19a");
  const x = [50, 150, 250, 350];
  s += pxSeq(0, 4, '<rect x="14" y="140" width="72" height="30" fill="#6b5a3a"/>' + kTree(34, 140, .9, "round") + kTree(66, 140, .7, "round") + pxLabel(50, 192, "Dead plants", 11), 6);
  s += pxSeq(1, 4, '<rect x="114" y="100" width="72" height="26" fill="#b79f6e"/><rect x="114" y="126" width="72" height="44" fill="#6b5a3a"/><path d="M130 150q8-10 16 0M156 156q8-8 14 0" stroke="#3f6a3a" stroke-width="3" fill="none"/>' + pxLabel(150, 192, "Buried", 11), 6);
  s += pxSeq(2, 4, '<rect x="214" y="104" width="72" height="66" fill="#8a7a58"/><path d="M232 84v18M250 84v18M268 84v18M232 102l-6-8M232 102l6-8M250 102l-6-8M250 102l6-8M268 102l-6-8M268 102l6-8" stroke="#c8432f" stroke-width="3" stroke-linecap="round"/>' + pxLabel(250, 192, "Heat and pressure", 11), 6);
  s += pxSeq(3, 4, '<path d="M318 160q0-40 20-44t26 6q8 20 0 38Z" fill="#23262c" stroke="' + INK + '" stroke-width="2.4"/><path d="M334 128l8 6M346 140l6 4" stroke="#6a707c" stroke-width="2"/>' + pxLabel(350, 192, "Coal", 11), 6);
  return s + kCap(cap);
}
function pxAshLavaSVG(cap) {
  let s = tpBg(cap, "#d8e2ea", "#a9b488") + '<path d="M60 176L190 56H210L340 176Z" fill="#8a7a68" stroke="' + INK + '" stroke-width="2.6"/>';
  [["#bfb8ac", 0], ["#3a3a44", 1], ["#bfb8ac", 2], ["#3a3a44", 3]].forEach(function (c, i) {
    const y = 176 - (i + 1) * 28;
    s += pxSeq(i, 4, '<path d="M' + (60 + (176 - y - 28) * 130 / 120 + 0) + " " + (y + 28) + "L" + (60 + (176 - y) * 130 / 120) + " " + y + "H" + (340 - (176 - y) * 130 / 120) + "L" + (340 - (176 - y - 28) * 130 / 120) + " " + (y + 28) + 'Z" fill="' + c[0] + '" stroke="' + INK + '" stroke-width="1.6"/>', 6);
  });
  s += pxLabel(332, 70, "Ash settles", 11) + pxLabel(332, 92, "Lava cools to rock", 11);
  return s + kCap(cap);
}
function pxPlatesApartSVG(cap) {
  let s = tpBg(cap, "#d8e6ee", "#6aa0d8") + '<rect x="0" y="110" width="400" height="100" fill="#6aa0d8" opacity=".35"/>';
  s += pxSeq(0, 3, '<rect x="20" y="124" width="150" height="50" fill="#b5a692" stroke="' + INK + '" stroke-width="2.6"/><path d="M150 150h-34M126 142l-10 8l10 8" stroke="' + INK + '" stroke-width="3" fill="none"/>' + pxLabel(90, 196, "North American plate", 11), 8);
  s += pxSeq(1, 3, '<rect x="230" y="124" width="150" height="50" fill="#a89a8a" stroke="' + INK + '" stroke-width="2.6"/><path d="M250 150h34M274 142l10 8l-10 8" stroke="' + INK + '" stroke-width="3" fill="none"/>' + pxLabel(310, 196, "Eurasian plate", 11), 8);
  s += pxSeq(2, 3, '<path d="M170 174V124H230V174Z" fill="#d9542f" stroke="' + INK + '" stroke-width="2.4"/><path d="M186 124l14-24l14 24" fill="#d9542f" stroke="' + INK + '" stroke-width="2.4"/>' + pxLabel(200, 62, "Mid Atlantic Ridge", 11), 8);
  return s + kCap(cap);
}
function pxHumanFeaturesSVG(cap) {
  let s = tpBg(cap, "#d8e6ee", "#a9b488") + '<rect x="0" y="150" width="400" height="60" fill="#8f9a70"/>';
  s += pxSeq(0, 3, '<path d="M0 190H170L190 150H0Z" fill="#4a4f58"/><path d="M0 170H170" stroke="#fbfbf4" stroke-width="2" stroke-dasharray="10 8"/>' + pxLabel(70, 118, "Motorway", 11), 8);
  s += pxSeq(1, 3, '<rect x="190" y="130" width="100" height="10" fill="#6b4a2f" stroke="' + INK + '" stroke-width="2"/><path d="M196 140v30M284 140v30" stroke="' + INK + '" stroke-width="4"/><rect x="170" y="176" width="140" height="34" fill="#6aa0d8"/>' + pxLabel(240, 108, "Bridge", 11), 8);
  s += pxSeq(2, 3, '<path d="M310 160V130L335 112L360 130V160Z" fill="#d9a07a" stroke="' + INK + '" stroke-width="2.4"/><rect x="326" y="140" width="14" height="20" fill="#6b4a2f"/>' + pxLabel(335, 100, "Houses", 11), 8);
  return s + kCap(cap);
}
function pxPhysicalFeaturesSVG(cap) {
  let s = tpBg(cap, "#d8e6ee", "#a9b488");
  s += pxSeq(0, 3, '<rect x="0" y="130" width="130" height="80" fill="#4a86b8"/><path d="M0 150q16-8 32 0t32 0t32 0t34 0" stroke="#fbfbf4" stroke-width="2" fill="none"/>' + pxLabel(60, 196, "Oceans", 11), 8);
  s += pxSeq(1, 3, '<path d="M130 210V80H200V130H260V210Z" fill="#b5a692" stroke="' + INK + '" stroke-width="2.6"/><path d="M130 80H200" stroke="#6aa070" stroke-width="6"/>' + pxLabel(195, 196, "Cliffs", 11), 8);
  s += pxSeq(2, 3, '<rect x="260" y="150" width="140" height="60" fill="#5a8a4a"/>' + kTree(290, 176, 1.1, "round") + kTree(330, 180, 1.2, "round") + kTree(372, 176, 1, "round") + pxLabel(330, 200, "Woodland", 11), 8);
  return s + kCap(cap);
}
function pxPatchAll9() {
  pxPatchBeat("sci3-rocks", "Sometimes tree resin hardens into amber.", function () { return pxAmberSVG("Amber"); }, null);
  pxPatchBeat("sci3-rocks", "Some fossils are imprints of parts of living things", function () { return pxImprintsSVG("Imprints"); }, null);
  pxPatchBeat("sci3-rocks", "A shell is buried under layers of sediment.", function () { return pxShellBuriedSVG("A shell is buried"); }, null);
  pxPatchBeat("sci3-rocks", "An insect is caught in sticky tree resin.", function () { return pxResinInsectSVG("An insect in resin"); }, null);
  pxPatchBeat("sci3-rocks", "A leaf presses into soft mud.", function () { return pxLeafMudSVG("A leaf in mud"); }, null);
  pxPatchBeat("sci3-rocks", "Fossils can come from different plants and animals.", function () { return pxFossilsMixSVG("Fossils"); }, null);
  pxPatchBeat("sci3-rocks", "Weathering breaks rocks down on Earth", function () { return pxWeatherBreakSVG("Weathering"); }, null);
  pxPatchBeat("geo-resources", "Coal began as dead plants.", function () { return pxCoalFormSVG("How coal formed"); }, null);
  pxPatchBeat("geo-volcanoes", "Ash settles in a layer.", function () { return pxAshLavaSVG("Layers alternate"); }, null);
  pxPatchBeat("geo-volcanoes", "Iceland sits on the Mid Atlantic Ridge.", function () { return pxPlatesApartSVG("Plates move apart"); }, null);
  pxPatchBeat("geo-uk", "Motorways, bridges and houses are human features.", function () { return pxHumanFeaturesSVG("Human features"); }, null);
  pxPatchBeat("geo-uk", "Oceans, cliffs and woodland are physical features.", function () { return pxPhysicalFeaturesSVG("Physical features"); }, null);
}
