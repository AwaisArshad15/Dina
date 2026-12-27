// Science Year 5 materials kit: material icons, beaker and separation scenes. Prefix g5m. Function declarations only at load time.

// One material or object icon centred near (0,0). Sizes about 50 x 50.
function g5mIcon(k) {
  const I = "#1d2b3a";
  const S = 'stroke="' + I + '" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';
  if (k === "wood") return '<rect x="-26" y="-12" width="52" height="26" rx="3" fill="#b9854c" ' + S + '/><path d="M-20,-4 q10,-5 20,0 t20,0 M-20,6 q10,-5 20,0 t20,0" fill="none" stroke="#8a5a2b" stroke-width="1.5"/>';
  if (k === "metal") return '<rect x="-26" y="-9" width="52" height="20" rx="4" fill="#c5ccd4" ' + S + '/><path d="M-20,-3 H12" stroke="#fff" stroke-width="3" stroke-linecap="round"/>';
  if (k === "plastic") return '<path d="M-10,-24 H10 V-16 L16,-8 V20 Q0,26 -16,20 V-8 L-10,-16 Z" fill="#8fd0e8" ' + S + '/><rect x="-8" y="-30" width="16" height="7" rx="2" fill="#e86f3a" ' + S + "/>";
  if (k === "glass") return '<path d="M-14,-22 H14 L11,22 H-11 Z" fill="#dff1f8" opacity=".9" ' + S + '/><path d="M-8,-16 L-6,14" stroke="#fff" stroke-width="3" stroke-linecap="round"/>';
  if (k === "fabric") return '<path d="M-24,-14 Q0,-22 24,-14 V16 Q0,24 -24,16 Z" fill="#d85a7f" ' + S + '/><path d="M-24,-4 Q0,-12 24,-4 M-24,6 Q0,-2 24,6" fill="none" stroke="#f2a6bb" stroke-width="2"/>';
  if (k === "stone") return '<path d="M-24,12 L-18,-10 L0,-18 L20,-8 L26,12 Z" fill="#9aa0a6" ' + S + '/><path d="M-8,-4 l8,6 M8,-2 l-4,8" fill="none" stroke="#6b7076" stroke-width="1.5"/>';
  if (k === "rubber") return '<circle cx="0" cy="0" r="18" fill="#3a3f48" ' + S + '/><circle cx="0" cy="0" r="8" fill="#eef1e6" ' + S + "/>";
  if (k === "magnet") return '<path d="M-18,22 V-6 A18,18 0 0 1 18,-6 V22 H8 V-6 A8,8 0 0 0 -8,-6 V22 Z" fill="#d83a3a" ' + S + '/><rect x="-18" y="12" width="10" height="10" fill="#e8ecf0" ' + S + '/><rect x="8" y="12" width="10" height="10" fill="#e8ecf0" ' + S + "/>";
  if (k === "clip") return '<path d="M-10,12 V-12 a8,8 0 0 1 16,0 V14 a5,5 0 0 1 -10,0 V-8" fill="none" stroke="#9aa6b2" stroke-width="3" stroke-linecap="round"/>';
  if (k === "mug") return '<path d="M-16,-14 H12 V12 Q12,22 -2,22 Q-16,22 -16,12 Z" fill="#f4f4f0" ' + S + '/><path d="M12,-6 q12,0 12,8 q0,8 -12,8" fill="none" ' + S + "/>";
  if (k === "glove") return '<path d="M-14,20 V-6 Q-14,-14 -8,-14 V-24 Q-8,-28 -4,-28 Q0,-28 0,-24 V-14 H4 V-26 Q4,-30 8,-30 Q12,-30 12,-26 V-8 L18,0 V20 Z" fill="#e3a53a" ' + S + "/>";
  if (k === "sugar") return '<rect x="-16" y="-14" width="32" height="28" rx="3" fill="#f6f6f2" ' + S + '/><circle cx="-6" cy="-4" r="1.6" fill="#c8c8c0"/><circle cx="4" cy="2" r="1.6" fill="#c8c8c0"/><circle cx="-2" cy="8" r="1.6" fill="#c8c8c0"/><circle cx="8" cy="-8" r="1.6" fill="#c8c8c0"/>';
  if (k === "sand") return '<path d="M-26,16 Q-10,-14 0,-14 Q12,-14 26,16 Z" fill="#e3c27a" ' + S + '/><circle cx="-6" cy="6" r="1.4" fill="#a8863a"/><circle cx="6" cy="8" r="1.4" fill="#a8863a"/><circle cx="0" cy="0" r="1.4" fill="#a8863a"/>';
  if (k === "salt") return '<path d="M-14,-16 H14 L10,18 H-10 Z" fill="#f6f6f2" ' + S + '/><rect x="-12" y="-24" width="24" height="9" rx="3" fill="#8fa3b8" ' + S + '/><circle cx="-3" cy="-2" r="1.4" fill="#b8b8b0"/><circle cx="4" cy="6" r="1.4" fill="#b8b8b0"/>';
  if (k === "flour") return '<path d="M-14,-18 H14 L16,20 H-16 Z" fill="#f2ead2" ' + S + '/><path d="M-14,-6 H14" stroke="#c8b98a" stroke-width="2"/>';
  if (k === "pebbles") return '<ellipse cx="-12" cy="8" rx="11" ry="8" fill="#9aa0a6" ' + S + '/><ellipse cx="8" cy="10" rx="13" ry="9" fill="#b0b5ba" ' + S + '/><ellipse cx="-2" cy="-6" rx="10" ry="8" fill="#8a9096" ' + S + "/>";
  if (k === "bulbmat") return '<circle cx="0" cy="0" r="14" fill="#ffe27a" ' + S + '/><path d="M-6,14 H6 V22 H-6 Z" fill="#9aa6b2" ' + S + "/>";
  return g5Ani(k);
}

// Row of material icons with labels. items [{k,label,sub}], hl = highlighted index, arrows if arrows true.
function g5mRow(cap, items, hl, arrows) {
  const n = items.length;
  const gap = 380 / n;
  const sc = n <= 2 ? 1.5 : n === 3 ? 1.2 : n === 4 ? 1.0 : n === 5 ? 0.85 : 0.72;
  const labY = Math.round(104 + 30 * sc + 10);
  let s = tpBg(cap, "#eaf1f4", "#e3ecd4");
  const tot = arrows ? 2 * n - 1 : n;
  items.forEach(function (it, i) {
    const cx = 10 + gap * (i + 0.5);
    if (hl === i) s += '<ellipse cx="' + cx + '" cy="104" rx="' + (gap / 2 - 3) + '" ry="' + (34 * sc) + '" fill="#f2e08a" opacity=".55"/>';
    s += '<g data-seq="' + (arrows ? 2 * i : i) + "/" + tot + '" data-rise="8" data-ms="500"><g transform="translate(' + cx + ",104) scale(" + sc + ')">' + g5mIcon(it.k) + "</g>";
    s += '<text class="svgt" x="' + cx + '" y="' + labY + '" text-anchor="middle" style="font-size:' + (n > 4 ? 10.5 : 13) + 'px">' + it.label + "</text>";
    if (it.sub) s += '<text class="svgt" x="' + cx + '" y="' + (labY + 15) + '" text-anchor="middle" style="font-size:' + (n > 4 ? 9 : 10.5) + 'px">' + it.sub + "</text>";
    s += "</g>";
    if (arrows && i < n - 1) {
      const x2 = cx + gap / 2 + 4;
      s += '<g data-seq="' + (2 * i + 1) + "/" + tot + '" data-rise="0" data-ms="420"><path d="M' + (x2 - 18) + ",104 L" + x2 + ',104" stroke="' + INK + '" stroke-width="2.6" fill="none"/><path d="M' + (x2 - 6) + ",98 L" + (x2 + 2) + ",104 L" + (x2 - 6) + ',110" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>';
    }
  });
  return s + kCap(cap);
}

// Beaker of water. mode: "sugar" step 0 sugar on top, 1 grains sinking, 2 clear solution with a note; "sand" step 0 sand on top, 1 stirred, 2 settled (insoluble); "salt" like sugar.
function g5mBeaker(cap, mode, step) {
  const I = "#1d2b3a";
  const S = 'stroke="' + I + '" stroke-width="2" stroke-linejoin="round"';
  let s = tpBg(cap, "#eaf1f4", "#e3ecd4");
  const dissolver = mode === "sugar" || mode === "salt";
  const water = dissolver && step >= 2 ? "#cfe9f5" : "#a9d6ee";
  s += '<path d="M150,64 L158,176 Q200,186 242,176 L250,64" fill="#f4fafd" opacity=".9" ' + S + "/>";
  s += '<path d="M154,92 L158,176 Q200,186 242,176 L246,92 Z" fill="' + water + '"/>';
  s += '<path d="M150,64 L158,176 Q200,186 242,176 L250,64" fill="none" ' + S + "/>";
  const grain = mode === "salt" ? "#f6f6f2" : mode === "sugar" ? "#f6f6f2" : "#d9b66a";
  const edge = mode === "sand" ? "#a8863a" : "#b8b8b0";
  const dots = function (pts, r) { return pts.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + r + '" fill="' + grain + '" stroke="' + edge + '" stroke-width="1"/>'; }).join(""); };
  if (step === 0) s += dots([[184, 80], [196, 76], [208, 80], [190, 70], [202, 70], [214, 74]], 4);
  if (step === 1) s += dots([[178, 120], [196, 134], [212, 124], [188, 152], [206, 146], [220, 138], [172, 144]], 4);
  if (step >= 2 && !dissolver) s += dots([[172, 170], [180, 172], [188, 173], [196, 174], [204, 174], [212, 173], [220, 172], [228, 170], [184, 166], [200, 168], [216, 166]], 4);
  if (step >= 2 && dissolver) s += '<text class="svgt" x="268" y="136" style="font-size:12px">clear, still there</text>';
  if (step === 1 && dissolver) s += '<path d="M236,50 L222,96" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/>';
  if (step === 1 && mode === "sand") s += '<path d="M236,50 L222,96" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/>';
  if (step === 1 && mode === "sand") s = s.replace(water, "#c9c2a0");
  return s + kCap(cap);
}

// Separation scenes. kind: filter, sieve, evaporate, still, magnet.  step 0 start, 1 end.
function g5mSep(cap, kind, step) {
  const I = "#1d2b3a";
  const S = 'stroke="' + I + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
  let s = tpBg(cap, "#eaf1f4", "#e3ecd4");
  if (kind === "filter") {
    s += '<path d="M150,76 H250 L214,128 V138 H186 V128 Z" fill="#f6f1e0" ' + S + '/><path d="M160,80 H240 L212,122 H188 Z" fill="#fbf8ec"/>';
    s += '<rect x="170" y="142" width="60" height="50" rx="4" fill="#f4fafd" ' + S + "/>";
    if (step === 0) s += '<circle cx="190" cy="92" r="4" fill="#d9b66a" stroke="#a8863a"/><circle cx="204" cy="100" r="4" fill="#d9b66a" stroke="#a8863a"/><circle cx="218" cy="92" r="4" fill="#d9b66a" stroke="#a8863a"/><path d="M200,58 V76" stroke="#7fb9d8" stroke-width="5" stroke-linecap="round"/>';
    if (step === 1) s += '<circle cx="192" cy="112" r="4" fill="#d9b66a" stroke="#a8863a"/><circle cx="202" cy="114" r="4" fill="#d9b66a" stroke="#a8863a"/><circle cx="212" cy="112" r="4" fill="#d9b66a" stroke="#a8863a"/><path d="M174,164 H226 V188 H174 Z" fill="#a9d6ee"/><path d="M200,140 V162" stroke="#7fb9d8" stroke-width="4" stroke-linecap="round"/>';
    s += '<text class="svgt" x="262" y="104" style="font-size:12px">filter paper</text><text class="svgt" x="236" y="170" style="font-size:12px">clear water</text>';
  }
  if (kind === "sieve") {
    s += '<ellipse cx="200" cy="108" rx="62" ry="12" fill="#c5ccd4" ' + S + '/><path d="M138,108 Q200,176 262,108" fill="#dfe5ea" ' + S + '/><path d="M150,118 L250,118 M158,130 L242,130 M170,142 L230,142" stroke="#9aa6b2" stroke-width="1.4"/>';
    s += '<circle cx="178" cy="104" r="7" fill="#9aa0a6" ' + S + '/><circle cx="198" cy="100" r="8" fill="#8a9096" ' + S + '/><circle cx="220" cy="104" r="7" fill="#9aa0a6" ' + S + "/>";
    if (step === 1) s += '<circle cx="190" cy="176" r="2" fill="#d9b66a"/><circle cx="202" cy="184" r="2" fill="#d9b66a"/><circle cx="212" cy="178" r="2" fill="#d9b66a"/><circle cx="198" cy="170" r="2" fill="#d9b66a"/>';
    s += '<text class="svgt" x="270" y="104" style="font-size:12px">large pieces stay</text><text class="svgt" x="236" y="184" style="font-size:12px">small pieces fall</text>';
  }
  if (kind === "evaporate") {
    s += '<path d="M146,150 Q200,196 254,150 Z" fill="#dfe5ea" ' + S + "/>";
    if (step === 0) s += '<path d="M156,150 Q200,184 244,150 Z" fill="#cfe9f5"/><text class="svgt" x="200" y="132" text-anchor="middle" style="font-size:12px">salt dissolved in water</text>';
    if (step === 1) s += '<circle cx="180" cy="158" r="3" fill="#f6f6f2" stroke="#b8b8b0"/><circle cx="196" cy="164" r="3" fill="#f6f6f2" stroke="#b8b8b0"/><circle cx="212" cy="160" r="3" fill="#f6f6f2" stroke="#b8b8b0"/><circle cx="224" cy="156" r="3" fill="#f6f6f2" stroke="#b8b8b0"/><path d="M170,120 q6,-10 0,-20 M200,120 q6,-10 0,-20 M230,120 q6,-10 0,-20" fill="none" stroke="#7fb9d8" stroke-width="3" stroke-linecap="round"/><text class="svgt" x="200" y="86" text-anchor="middle" style="font-size:12px">water vapour leaves</text><text class="svgt" x="262" y="150" style="font-size:12px">salt is left</text>';
    s += '<path d="M184,176 q-6,10 0,18 q6,-8 0,-18 M204,176 q-6,10 0,18 q6,-8 0,-18 M224,176 q-6,10 0,18 q6,-8 0,-18" fill="#f2a33a" stroke="#c8761f" stroke-width="1.2" transform="translate(0,6)"/>';
  }
  if (kind === "still") {
    s += '<rect x="96" y="128" width="64" height="50" rx="4" fill="#cfe9f5" ' + S + '/><text class="svgt" x="128" y="198" text-anchor="middle" style="font-size:11px">salt water, heated</text>';
    s += '<path d="M128,128 q-6,-30 30,-56 H250 q26,0 26,24 V120" fill="none" stroke="#7fb9d8" stroke-width="3" stroke-dasharray="5 5"/>';
    s += '<rect x="246" y="130" width="56" height="48" rx="4" fill="#f4fafd" ' + S + '/><text class="svgt" x="274" y="198" text-anchor="middle" style="font-size:11px">cooled water</text>';
    s += '<text class="svgt" x="190" y="62" text-anchor="middle" style="font-size:12px">evaporates then condenses</text>';
    if (step === 1) s += '<path d="M252,164 H296 V174 H252 Z" fill="#a9d6ee"/><circle cx="116" cy="168" r="3" fill="#f6f6f2" stroke="#b8b8b0"/><circle cx="132" cy="170" r="3" fill="#f6f6f2" stroke="#b8b8b0"/><circle cx="146" cy="168" r="3" fill="#f6f6f2" stroke="#b8b8b0"/>';
  }
  if (kind === "magnet") {
    s += '<g transform="translate(200,70) scale(1.1)">' + g5mIcon("magnet") + '</g><g transform="translate(170,150) scale(.6)">' + g5mIcon("clip") + '</g><g transform="translate(200,152) scale(.7)">' + g5mIcon("sand") + '</g><g transform="translate(230,150) scale(.6)">' + g5mIcon("clip") + "</g>";
  }
  return s + kCap(cap);
}
