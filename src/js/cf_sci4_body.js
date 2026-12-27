// Science Year 4 body kit: digestive system picture, teeth picture, food-chain row with arrows, caterpillar. Prefix gk.
// Only function declarations and literals at load time.

function gkAni2(k) {
  const I = "#1d2b3a";
  const S = 'stroke="' + I + '" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  if (k === "caterpillar") {
    let g = "";
    for (let i = 0; i < 6; i++) g += '<circle cx="' + (-24 + i * 9) + '" cy="' + (4 + (i % 2) * -2) + '" r="8" fill="#8ac45a" ' + S + "/>";
    g += '<circle cx="32" cy="2" r="9" fill="#6fae3e" ' + S + '/><circle cx="35" cy="0" r="1.6" fill="' + I + '"/><path d="M34,-7 L38,-14 M30,-7 L28,-14" fill="none" ' + S + "/>";
    g += '<path d="M-24,12 v5 M-15,12 v5 M-6,12 v5 M3,12 v5 M12,12 v5" fill="none" ' + S + "/>";
    return g;
  }
  return gkAni(k);
}

// A chain of living things with arrows pointing from the food to the one that eats it.
function gkChain(cap, items, hl) {
  const n = items.length;
  const gap = 380 / n;
  const sc = n === 2 ? 1.5 : n === 3 ? 1.05 : 0.8;
  const labY = Math.max(150, Math.round(104 + 26 * sc + 8));
  let s = tpBg(cap, "#eaf1f4", "#e3ecd4");
  const tot = 2 * n - 1;
  items.forEach(function (it, i) {
    const cx = 10 + gap * (i + 0.5);
    const lit = hl === i;
    if (lit) s += '<ellipse cx="' + cx + '" cy="' + (104 + 4 * sc) + '" rx="' + (gap / 2 - 6) + '" ry="' + (36 * sc) + '" fill="#f2e08a" opacity=".55"/>';
    s += '<g data-seq="' + 2 * i + "/" + tot + '" data-rise="8" data-ms="520"><g transform="translate(' + cx + ",104) scale(" + sc + ')">' + gkAni2(it.k) + "</g>";
    s += '<text class="svgt" x="' + cx + '" y="' + labY + '" text-anchor="middle" style="font-size:' + (n > 3 ? 11 : 13) + 'px">' + it.label + "</text>";
    if (it.sub) s += '<text class="svgt" x="' + cx + '" y="' + (labY + 16) + '" text-anchor="middle" style="font-size:' + (n > 3 ? 9.5 : 11) + 'px">' + it.sub + "</text>";
    s += "</g>";
    if (i < n - 1) {
      const hw = function (k) { return k === "caterpillar" ? 46 : (k === "flower" || k === "tree" || k === "sapling") ? 18 : 38; };
      const x1 = cx + hw(it.k) * sc + 6, x2 = cx + gap - hw(items[i + 1].k) * sc - 6, y = 104;
      s += '<g data-seq="' + (2 * i + 1) + "/" + tot + '" data-rise="0" data-ms="420"><path d="M' + x1 + "," + y + " L" + (x2 - 6) + "," + y + '" stroke="' + INK + '" stroke-width="3" fill="none"/><polygon points="' + x2 + "," + y + " " + (x2 - 10) + "," + (y - 6) + " " + (x2 - 10) + "," + (y + 6) + '" fill="' + INK + '"/></g>';
    }
  });
  return s + kCap(cap);
}

// The digestive system: shows the first n parts in turn. hl = index of the part to highlight (0 to 6). fn adds each job.
function gkGut(cap, n, hl, fn) {
  const P0 = [
    ["Mouth", "chews food, adds saliva", 62, 150, 66],
    ["Oesophagus", "tube to the stomach", 86, 150, 92],
    ["Stomach", "acid breaks food down", 114, 168, 126],
    ["Small intestine", "nutrients absorbed", 140, 160, 160],
    ["Large intestine", "water removed", 162, 182, 160],
    ["Rectum", "stores faeces", 182, 134, 194],
    ["Anus", "faeces leave the body", 200, 150, 204]
  ];
  const INKC = INK;
  const st = function (w, c) { return 'stroke="' + c + '" stroke-width="' + w + '" fill="none" stroke-linecap="round" stroke-linejoin="round"'; };
  const col = function (i, base) { return hl === i ? "#f2c230" : base; };
  let s = tpBg(cap, "#f6efe3", "#f0e6d6");
  s += '<g transform="translate(-62,0)"><ellipse cx="150" cy="60" rx="21" ry="18" fill="#f3d9bd" stroke="' + INKC + '" stroke-width="1.5"/>';
  s += '<path d="M104,86 Q104,80 124,78 L176,78 Q196,80 196,86 L198,206 L102,206 Z" fill="#f7e8d2" stroke="' + INKC + '" stroke-width="1.5"/>';
  const parts = [
    '<ellipse cx="150" cy="66" rx="9" ry="4.5" fill="' + col(0, "#d9604f") + '" stroke="' + INKC + '" stroke-width="1.2"/>',
    '<path d="M150,76 L150,112" ' + st(8, INKC) + '/><path d="M150,76 L150,112" ' + st(5.5, col(1, "#e8836f")) + "/>",
    '<path d="M144,114 Q136,126 150,138 Q172,142 180,128 Q176,114 156,114 Z" fill="' + col(2, "#e8a05a") + '" stroke="' + INKC + '" stroke-width="1.5"/>',
    '<path d="M126,150 L172,150 L126,158 L172,158 L126,166 L172,166 L128,174" ' + st(8, INKC) + '/><path d="M126,150 L172,150 L126,158 L172,158 L126,166 L172,166 L128,174" ' + st(5.5, col(3, "#e5b84a")) + "/>",
    '<path d="M180,184 L182,144 L118,144 L118,184" ' + st(10, INKC) + '/><path d="M180,184 L182,144 L118,144 L118,184" ' + st(7.5, col(4, "#b87f4a")) + "/>",
    '<path d="M118,184 Q118,198 148,198" ' + st(8, INKC) + '/><path d="M118,184 Q118,198 148,198" ' + st(5.5, col(5, "#8a5a3a")) + "/>",
    '<circle cx="152" cy="204" r="4.5" fill="' + col(6, "#5a3a2a") + '" stroke="' + INKC + '" stroke-width="1.2"/>'
  ];
  let lab = "";
  for (let i = 0; i < n && i < 7; i++) {
    const p = P0[i];
    s += '<g data-seq="' + i + "/" + n + '" data-rise="6" data-ms="480">' + parts[i] + "</g>";
    lab += '<g data-seq="' + i + "/" + n + '" data-rise="0" data-ms="480"><path d="M' + (p[3] - 60) + "," + p[4] + " L" + (p[3] - 24) + "," + p[2] + ' L146,' + p[2] + '" fill="none" stroke="' + INKC + '" stroke-width="1"/>';
    lab += '<text class="svgt" x="150" y="' + (p[2] + 4) + '" style="font-size:12px">' + p[0] + (fn ? ": " + p[1] : "") + "</text></g>";
  }
  s += "</g>" + lab;
  return s + kCap(cap);
}

// Teeth: kinds is a list of "incisor", "canine", "premolar", "molar". hl = kind to highlight. fn adds each job.
function gkTeeth(cap, kinds, hl, fn) {
  const I = "#1d2b3a";
  const SK = 'stroke="' + I + '" stroke-width="1.6" stroke-linejoin="round"';
  const D = {
    incisor: ["Incisor", "cuts and bites", "M-15,-8 H15 V32 Q0,38 -15,32 Z", '<path d="M-9,-8 L-6,-40 H6 L9,-8 Z" fill="#f1e3c6" ' + SK + "/>"],
    canine: ["Canine", "rips and tears", "M-15,-8 H15 V12 L0,42 L-15,12 Z", '<path d="M-8,-8 L-4,-44 H4 L8,-8 Z" fill="#f1e3c6" ' + SK + "/>"],
    premolar: ["Premolar", "tears and grinds", "M-18,-8 H18 V24 Q9,36 0,26 Q-9,36 -18,24 Z", '<path d="M-10,-8 L-7,-38 H7 L10,-8 Z" fill="#f1e3c6" ' + SK + "/>"],
    molar: ["Molar", "chews and grinds", "M-28,-8 H28 V24 Q19,36 9.5,26 Q0,36 -9.5,26 Q-19,36 -28,24 Z", '<path d="M-20,-8 L-17,-38 H-8 L-5,-8 Z M5,-8 L8,-38 H17 L20,-8 Z" fill="#f1e3c6" ' + SK + "/>"]
  };
  const n = kinds.length;
  const gap = 380 / n;
  let s = tpBg(cap, "#f6efe3", "#f0e6d6");
  s += '<path d="M14,98 Q200,84 386,98 L386,104 Q200,92 14,104 Z" fill="#e8a09a" stroke="' + I + '" stroke-width="1.5"/>';
  kinds.forEach(function (k, i) {
    const cx = 10 + gap * (i + 0.5), d = D[k];
    s += '<g data-seq="' + i + "/" + n + '" data-rise="8" data-ms="520"><g transform="translate(' + cx + ',100) scale(1.35)">' + d[3] + '<path d="' + d[2] + '" fill="' + (hl === k ? "#f2e08a" : "#fbfbf4") + '" ' + SK + "/></g>";
    s += '<text class="svgt" x="' + cx + '" y="172" text-anchor="middle" style="font-size:13px">' + d[0] + "</text>";
    if (fn) s += '<text class="svgt" x="' + cx + '" y="190" text-anchor="middle" style="font-size:11px">' + d[1] + "</text>";
    s += "</g>";
  });
  return s + kCap(cap);
}
