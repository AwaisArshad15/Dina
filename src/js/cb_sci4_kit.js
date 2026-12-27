// Science Year 4 kit: code-drawn animals and plants, a picture row, and the topic helper. Prefix gk.
// Only function declarations and literals at load time.

function gkAni(k) {
  const I = "#1d2b3a";
  const S = 'stroke="' + I + '" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const L = function (d) { return '<path d="' + d + '" fill="none" ' + S + "/>"; };
  if (k === "mammal") {
    return '<path d="M-22,2 Q-30,-8 -26,-14" fill="none" ' + S + '/><ellipse cx="0" cy="0" rx="22" ry="11" fill="#c9a46b" ' + S + "/>" +
      '<rect x="-17" y="6" width="6" height="14" rx="2" fill="#b58f55" ' + S + '/><rect x="-5" y="7" width="6" height="13" rx="2" fill="#b58f55" ' + S + '/><rect x="7" y="7" width="6" height="13" rx="2" fill="#b58f55" ' + S + '/><rect x="15" y="6" width="6" height="14" rx="2" fill="#b58f55" ' + S + "/>" +
      '<circle cx="24" cy="-8" r="8" fill="#c9a46b" ' + S + '/><path d="M20,-15 L19,-23 L26,-16" fill="#a67c3e" ' + S + '/><circle cx="27" cy="-9" r="1.6" fill="' + I + '"/><circle cx="32" cy="-6" r="1.8" fill="' + I + '"/>' +
      L("M-12,-7 l3,3 M-4,-9 l3,3 M4,-9 l3,3 M-8,3 l3,3 M2,3 l3,3");
  }
  if (k === "bird") {
    return '<path d="M-20,2 L-34,-4 L-32,6 Z" fill="#2f5fd0" ' + S + '/><ellipse cx="0" cy="2" rx="20" ry="12" fill="#5b8fd0" ' + S + '/><circle cx="18" cy="-10" r="8" fill="#5b8fd0" ' + S + "/>" +
      '<path d="M25,-11 L36,-8 L25,-6 Z" fill="#f2a33a" ' + S + '/><circle cx="20" cy="-11" r="1.6" fill="' + I + '"/><path d="M-6,0 Q4,-14 14,2 Q4,10 -6,0" fill="#2f5fd0" ' + S + "/>" + L("M-2,14 L-2,22 M6,14 L6,22 M-5,22 L1,22 M3,22 L9,22") + L("M-10,-2 l4,3 M-12,6 l4,2");
  }
  if (k === "reptile") {
    return '<path d="M-24,8 Q-34,8 -36,12 Q-28,12 -22,12" fill="#6b9a4a" ' + S + '/><path d="M-24,10 Q-24,-14 0,-14 Q24,-14 24,10 Z" fill="#7aa95a" ' + S + "/>" + L("M-12,-10 L-8,0 L-12,8 M0,-14 L0,10 M12,-10 L8,0 L12,8 M-20,0 H20") +
      '<rect x="-16" y="9" width="8" height="8" rx="2" fill="#6b9a4a" ' + S + '/><rect x="8" y="9" width="8" height="8" rx="2" fill="#6b9a4a" ' + S + '/><ellipse cx="30" cy="2" rx="8" ry="6" fill="#6b9a4a" ' + S + '/><circle cx="33" cy="0" r="1.5" fill="' + I + '"/>';
  }
  if (k === "amphibian") {
    return '<path d="M-24,12 Q-34,12 -30,4 L-18,8 Z" fill="#4f9a3a" ' + S + '/><ellipse cx="0" cy="4" rx="22" ry="12" fill="#6fbf4a" ' + S + '/><path d="M16,0 Q28,-10 34,2 Q28,10 18,8 Z" fill="#6fbf4a" ' + S + "/>" +
      '<circle cx="26" cy="-8" r="5" fill="#fbfbf4" ' + S + '/><circle cx="27" cy="-8" r="2" fill="' + I + '"/><circle cx="14" cy="-8" r="5" fill="#fbfbf4" ' + S + '/><circle cx="15" cy="-8" r="2" fill="' + I + '"/>' + L("M-6,10 L-2,18 L6,18 M14,12 L18,18 L26,18");
  }
  if (k === "fish") {
    return '<path d="M-20,0 L-36,-12 L-36,12 Z" fill="#f2a33a" ' + S + '/><ellipse cx="0" cy="0" rx="24" ry="13" fill="#f28a3a" ' + S + '/><path d="M-4,-12 L4,-22 L12,-11" fill="#f2a33a" ' + S + '/><circle cx="14" cy="-3" r="2" fill="' + I + '"/>' +
      L("M-8,-6 q3,3 0,6 M-1,-6 q3,3 0,6 M6,-6 q3,3 0,6 M-8,2 q3,3 0,6 M-1,2 q3,3 0,6") + L("M22,4 q3,0 4,-2");
  }
  if (k === "insect") {
    return L("M-12,-4 L-20,-16 M0,-4 L0,-18 M12,-4 L20,-16") + L("M-12,6 L-22,14 M0,6 L0,16 M12,6 L22,14") + '<ellipse cx="-14" cy="0" rx="9" ry="6" fill="#e0b431" ' + S + '/><ellipse cx="0" cy="0" rx="8" ry="6" fill="#c8761f" ' + S + '/><ellipse cx="14" cy="0" rx="7" ry="5" fill="#8a4a2a" ' + S + "/>" +
      L("M20,-4 Q26,-14 30,-12 M20,-2 Q28,-8 32,-4") + '<path d="M-4,-4 Q0,-20 8,-6" fill="#e9f3f8" ' + S + "/>";
  }
  if (k === "spider") {
    return L("M-6,-2 L-18,-14 L-28,-8 M-6,0 L-22,-4 L-32,2 M-6,2 L-20,8 L-28,16 M-4,4 L-12,12 L-16,20") + L("M6,-2 L18,-14 L28,-8 M6,0 L22,-4 L32,2 M6,2 L20,8 L28,16 M4,4 L12,12 L16,20") + '<ellipse cx="0" cy="4" rx="9" ry="10" fill="#6b4a2a" ' + S + '/><circle cx="0" cy="-8" r="6" fill="#8a6a4a" ' + S + '/><circle cx="-2" cy="-9" r="1.2" fill="' + I + '"/><circle cx="2" cy="-9" r="1.2" fill="' + I + '"/>';
  }
  if (k === "snail") {
    return '<path d="M-24,14 Q-24,6 -14,6 L22,6 Q30,6 30,0 L30,-8" fill="none" stroke="#c9a46b" stroke-width="9" stroke-linecap="round"/><path d="M-24,14 H26" stroke="' + I + '" stroke-width="1.5" fill="none"/><circle cx="-4" cy="-4" r="14" fill="#c8761f" ' + S + '/><path d="M-4,-4 m-3,0 a3,3 0 1 1 6,0 a7,7 0 1 1 -10,0" fill="none" ' + S + "/>" + L("M30,-10 L28,-18 M34,-10 L38,-18") + '<circle cx="28" cy="-18" r="1.8" fill="' + I + '"/><circle cx="38" cy="-18" r="1.8" fill="' + I + '"/>';
  }
  if (k === "worm") {
    return '<path d="M-30,10 Q-22,-8 -12,6 T6,6 T24,0 T32,-8" fill="none" stroke="' + I + '" stroke-width="11" stroke-linecap="round"/><path d="M-30,10 Q-22,-8 -12,6 T6,6 T24,0 T32,-8" fill="none" stroke="#e08a8a" stroke-width="8" stroke-linecap="round"/>' + L("M-16,4 l2,-5 M-4,8 l2,-5 M8,6 l2,-5 M20,2 l2,-5") + '<circle cx="31" cy="-9" r="1.5" fill="' + I + '"/>';
  }
  if (k === "flower") {
    let s = L("M0,20 L0,-6") + '<path d="M0,12 Q-14,10 -16,0 Q-4,0 0,12 Z" fill="#6aa84f" ' + S + '/><path d="M0,8 Q14,6 16,-4 Q4,-4 0,8 Z" fill="#6aa84f" ' + S + "/>";
    [0, 72, 144, 216, 288].forEach(function (a) { s += '<ellipse cx="0" cy="-20" rx="5" ry="8" fill="#e86f9a" ' + S + ' transform="rotate(' + a + ' 0 -12) translate(0 -2)"/>'; });
    return s + '<circle cx="0" cy="-12" r="5" fill="#f2c94c" ' + S + "/>";
  }
  if (k === "fern") {
    let s = L("M0,22 Q4,0 0,-22");
    [-16, -8, 0, 8, 16].forEach(function (y) { s += L("M0," + y + " Q-12," + (y - 6) + " -18," + (y - 2)) + L("M0," + y + " Q12," + (y - 6) + " 18," + (y - 2)); });
    return '<g stroke="#4f9a3a">' + s + "</g>";
  }
  if (k === "moss") {
    let s = "";
    [[-16, 12, 9], [-4, 8, 11], [10, 12, 10], [20, 14, 7], [-24, 15, 6]].forEach(function (c) { s += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="#7fc15a" ' + S + "/>"; });
    return s + L("M-12,10 l0,-3 M0,4 l0,-3 M12,10 l0,-3");
  }
  if (k === "conifer") {
    return '<rect x="-3" y="12" width="6" height="12" fill="#6b4a2a" ' + S + '/><path d="M0,-24 L-14,-6 H14 Z" fill="#2f7a4a" ' + S + '/><path d="M0,-14 L-18,6 H18 Z" fill="#3a8a52" ' + S + '/><path d="M0,-4 L-22,16 H22 Z" fill="#2f7a4a" ' + S + '/><ellipse cx="-6" cy="8" rx="3" ry="4" fill="#a67c3e" ' + S + "/>";
  }
  if (k === "tree-autumn") {
    return '<rect x="-3" y="4" width="6" height="18" fill="#6b4a2a" ' + S + '/><circle cx="0" cy="-8" r="16" fill="#e0903a" ' + S + '/><circle cx="-10" cy="-2" r="9" fill="#c8761f" ' + S + '/><circle cx="-14" cy="24" r="2" fill="#e0903a"/><circle cx="12" cy="22" r="2" fill="#c8761f"/><circle cx="4" cy="26" r="2" fill="#e0903a"/>';
  }
  if (k === "tree-bare") {
    return '<rect x="-3" y="4" width="6" height="18" fill="#6b4a2a" ' + S + "/>" + L("M0,4 L0,-20 M0,-4 L-12,-16 M0,-10 L12,-22 M0,-12 L-8,-24 M-12,-16 L-18,-18 M12,-22 L18,-22");
  }
  if (k === "sapling") {
    return L("M0,22 L0,0") + '<path d="M0,10 Q-12,8 -14,-2 Q-2,-2 0,10 Z" fill="#7fc15a" ' + S + '/><path d="M0,4 Q12,2 14,-8 Q2,-8 0,4 Z" fill="#7fc15a" ' + S + '/><path d="M-14,22 H14" stroke="#6b4a2a" stroke-width="4" stroke-linecap="round"/>';
  }
  if (k === "stump") {
    return '<rect x="-12" y="6" width="24" height="16" fill="#8a6a3a" ' + S + '/><ellipse cx="0" cy="6" rx="12" ry="5" fill="#d9c58a" ' + S + '/><ellipse cx="0" cy="6" rx="6" ry="2.5" fill="none" ' + S + "/>";
  }
  if (k === "house") {
    return '<rect x="-16" y="-2" width="32" height="24" fill="#e6dcc3" ' + S + '/><path d="M-20,-2 L0,-20 L20,-2 Z" fill="#c8432f" ' + S + '/><rect x="-4" y="8" width="8" height="14" fill="#6b4a2a" ' + S + '/><rect x="-13" y="2" width="7" height="7" fill="#8ec9e8" ' + S + '/><rect x="6" y="2" width="7" height="7" fill="#8ec9e8" ' + S + "/>";
  }
  if (k === "bin") {
    return '<rect x="-14" y="-10" width="28" height="32" rx="3" fill="#3a8a52" ' + S + '/><rect x="-16" y="-14" width="32" height="6" rx="2" fill="#2f7a4a" ' + S + "/>" + L("M-6,0 L0,-5 L6,0 M6,6 L0,11 L-6,6 M-8,3 L-8,8");
  }
  if (k === "tree") {
    return '<rect x="-3" y="4" width="6" height="18" fill="#6b4a2a" ' + S + '/><circle cx="0" cy="-8" r="16" fill="#6aa84f" ' + S + '/><circle cx="-10" cy="-2" r="9" fill="#7fc15a" ' + S + "/>";
  }
  return "";
}

// items: [{k, label, sub}], up to 6. Each animal rises in turn.
function gkRow(cap, items, top, bottom) {
  const n = items.length;
  const gap = 380 / n;
  const sc = n === 1 ? 2 : n === 2 ? 1.7 : n > 4 ? 0.9 : 1.2;
  const labY = Math.max(152, Math.round(104 + 26 * sc + 6));
  let s = tpBg(cap, top || "#eaf1f4", bottom || "#e3ecd4");
  items.forEach(function (it, i) {
    const cx = 10 + gap * (i + 0.5);
    s += '<g data-seq="' + i + "/" + n + '" data-rise="8" data-ms="520"><g transform="translate(' + cx + ",104) scale(" + sc + ')">' + gkAni(it.k) + "</g>";
    s += '<text class="svgt" x="' + cx + '" y="' + labY + '" text-anchor="middle" style="font-size:' + (n > 4 ? 11 : 13) + 'px">' + it.label + "</text>";
    if (it.sub) s += '<text class="svgt" x="' + cx + '" y="' + (labY + 17) + '" text-anchor="middle" style="font-size:' + (n > 4 ? 9.5 : 11) + 'px">' + it.sub + "</text>";
    s += "</g>";
  });
  return s + kCap(cap);
}

// Two rows: a left heading with items and a right heading with items.
function gkSplit(cap, leftTitle, left, rightTitle, right) {
  let s = tpBg(cap, "#eaf1f4", "#e3ecd4");
  const col = function (x0, title, items, tint, seq0) {
    let g = '<rect x="' + (x0 + 6) + '" y="44" width="178" height="150" rx="10" fill="' + tint + '" stroke="' + INK + '" stroke-width="1.6"/>';
    g += '<text class="svgt" x="' + (x0 + 95) + '" y="64" text-anchor="middle" style="font-size:13px">' + title + "</text>";
    items.forEach(function (it, i) {
      const cx = x0 + 6 + 30 + (i % 3) * 59, cy = 100 + Math.floor(i / 3) * 52;
      g += '<g data-seq="' + (seq0 + i) + '/' + (left.length + right.length) + '" data-rise="8" data-ms="500"><g transform="translate(' + cx + "," + cy + ') scale(0.68)">' + gkAni(it.k) + '</g><text class="svgt" x="' + cx + '" y="' + (cy + 30) + '" text-anchor="middle" style="font-size:9.5px">' + it.label + "</text></g>";
    });
    return g;
  };
  return s + col(8, leftTitle, left, "#e6efe0", 0) + col(204, rightTitle, right, "#f3e9d4", left.length) + kCap(cap);
}

function gkTopic(id, group, strand, title, sources, levels) {
  defTopic({ id: id, subject: "science", group: group, year: 4, strand: strand, title: title, status: "draft", sources: sources, levels: levels });
}

// Classification key picture. node = "Leaf" or ["Question?", yesNode, noNode]. Depth shows in turn.
function gkKey(cap, node, hl) {
  const leaves = [];
  const cnt = function (n) { if (typeof n === "string") { leaves.push(n); return 1; } return cnt(n[1]) + cnt(n[2]); };
  cnt(node);
  const depthOf = function (n) { return typeof n === "string" ? 0 : 1 + Math.max(depthOf(n[1]), depthOf(n[2])); };
  const D = depthOf(node);
  const dy = D > 2 ? 46 : 62;
  let li = 0, s = tpBg(cap, "#f3ecd8", "#faf4e4"), edges = "", boxes = "";
  const W = leaves.length;
  const place = function (n, d, lab) {
    let x, y = 56 + d * dy;
    if (typeof n === "string") { x = 40 + (li + 0.5) * (320 / W); li++; }
    const kids = typeof n === "string" ? [] : [place(n[1], d + 1, "yes"), place(n[2], d + 1, "no")];
    if (typeof n !== "string") x = (kids[0].x + kids[1].x) / 2;
    const me = { x: x, y: y, leaf: typeof n === "string", text: typeof n === "string" ? n : n[0], d: d };
    kids.forEach(function (k, i) {
      edges += '<g data-seq="' + d + "/" + (D + 1) + '" data-rise="4" data-ms="500"><path d="M' + x + "," + (y + 12) + " L" + k.x + "," + (k.y - 12) + '" stroke="' + INK + '" stroke-width="1.6" fill="none"/><text class="svgt" x="' + ((x + k.x) / 2 + (i ? 9 : -9)) + '" y="' + ((y + k.y) / 2 + 3) + '" text-anchor="middle" style="font-size:9.5px">' + (i ? "no" : "yes") + "</text></g>";
    });
    const w = me.leaf ? Math.max(46, Math.min(me.text.length * 6 + 16, 380 / W)) : Math.max(60, me.text.length * 5.1 + 14);
    const fill = me.leaf ? (hl && hl === me.text ? "#f2e08a" : "#e6efe0") : "#fbfbf4";
    boxes += '<g data-seq="' + (d + (me.leaf ? 1 : 0)) + "/" + (D + 1) + '" data-rise="6" data-ms="500"><rect x="' + (x - w / 2) + '" y="' + (y - 12) + '" width="' + w + '" height="24" rx="' + (me.leaf ? 12 : 6) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="1.5"/><text class="svgt" x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" style="font-size:' + (me.leaf ? 10.5 : 9.5) + 'px">' + me.text + "</text></g>";
    return me;
  };
  place(node, 0);
  return s + edges + boxes + kCap(cap);
}
