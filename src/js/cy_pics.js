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
