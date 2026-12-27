// Science Year 5 kit: life-cycle stage drawings, human stage figures, flower diagram, stage chain, topic helper. Prefix g5.
// Only function declarations and literals at load time.

function g5Topic(id, group, strand, title, sources, levels) {
  defTopic({ id: id, subject: "science", group: group, year: 5, strand: strand, title: title, status: "draft", sources: sources, levels: levels });
}

// One person. kind: baby, toddler, child, teen, adult, middle, elder. All drawn around (0,0), feet near y 24.
function g5Person(kind) {
  const I = "#1d2b3a";
  const S = 'stroke="' + I + '" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  const skin = "#e8b98a";
  const P = {
    baby: { h: 0.45, hair: "#8a5a2b", cloth: "#9fd3e6", grey: false },
    toddler: { h: 0.6, hair: "#8a5a2b", cloth: "#f2a33a", grey: false },
    child: { h: 0.78, hair: "#5a3a1a", cloth: "#6fbf4a", grey: false },
    teen: { h: 0.95, hair: "#2a1a10", cloth: "#8a4a9e", grey: false },
    adult: { h: 1.0, hair: "#3a2412", cloth: "#2f5fd0", grey: false },
    middle: { h: 1.0, hair: "#7a6a5a", cloth: "#17856b", grey: false },
    elder: { h: 0.96, hair: "#d8d8d8", cloth: "#c8761f", grey: true }
  }[kind];
  const h = P.h;
  const top = 24 - 46 * h;
  const headR = kind === "baby" ? 10 : kind === "toddler" ? 9 : 8 * (0.9 + 0.1 * h);
  const headY = top + headR;
  const bodyTop = headY + headR - 1;
  let s = "";
  if (kind === "baby") {
    s += '<ellipse cx="0" cy="14" rx="14" ry="9" fill="' + P.cloth + '" ' + S + "/>";
    s += '<circle cx="-12" cy="2" r="10" fill="' + skin + '" ' + S + '/><circle cx="-15" cy="0" r="1.5" fill="' + I + '"/><circle cx="-9" cy="0" r="1.5" fill="' + I + '"/><path d="M-15,5 q3,2 6,0" fill="none" ' + S + "/>";
    s += '<path d="M-20,-6 q8,-6 16,0" fill="none" stroke="' + P.hair + '" stroke-width="2.5" stroke-linecap="round"/>';
    return s;
  }
  const bodyH = 24 * h + 6;
  s += '<path d="M-4,' + (bodyTop + bodyH) + " V24 M4," + (bodyTop + bodyH) + ' V24" fill="none" stroke="#2a3a55" stroke-width="3.2" stroke-linecap="round"/>';
  s += '<rect x="-' + (7 + 2 * h) + '" y="' + bodyTop + '" width="' + (14 + 4 * h) + '" height="' + bodyH + '" rx="4" fill="' + P.cloth + '" ' + S + "/>";
  s += '<path d="M-' + (7 + 2 * h) + "," + (bodyTop + 3) + " L-" + (12 + 2 * h) + "," + (bodyTop + bodyH - 4) + " M" + (7 + 2 * h) + "," + (bodyTop + 3) + " L" + (12 + 2 * h) + "," + (bodyTop + bodyH - 4) + '" fill="none" stroke="' + skin + '" stroke-width="3" stroke-linecap="round"/>';
  s += '<circle cx="0" cy="' + headY + '" r="' + headR + '" fill="' + skin + '" ' + S + "/>";
  s += '<path d="M-' + headR + "," + (headY - 1) + " Q0," + (headY - headR - 5) + " " + headR + "," + (headY - 1) + '" fill="' + P.hair + '" ' + S + "/>";
  s += '<circle cx="-3" cy="' + (headY + 1) + '" r="1.2" fill="' + I + '"/><circle cx="3" cy="' + (headY + 1) + '" r="1.2" fill="' + I + '"/><path d="M-2.5,' + (headY + 4.5) + " q2.5,2 5,0" + '" fill="none" ' + S + "/>";
  if (kind === "elder") s += '<path d="M10,' + (bodyTop + 6) + " L14,24" + '" stroke="#6b4a2a" stroke-width="2.5" stroke-linecap="round"/>';
  return s;
}

// Animals and plant stages not in the Year 4 kit.
function g5Ani(k) {
  const I = "#1d2b3a";
  const S = 'stroke="' + I + '" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  if (k === "egg") return '<ellipse cx="0" cy="6" rx="13" ry="17" fill="#f6efe0" ' + S + '/><path d="M-6,-4 q3,-6 8,-5" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>';
  if (k === "eggnest") return '<path d="M-24,12 Q0,30 24,12 L20,22 Q0,32 -20,22 Z" fill="#b58f55" ' + S + '/><ellipse cx="-8" cy="8" rx="9" ry="12" fill="#f6efe0" ' + S + '/><ellipse cx="8" cy="8" rx="9" ry="12" fill="#e7f0f6" ' + S + "/>";
  if (k === "hatchling") return '<path d="M-14,12 L-8,6 L-4,12 L0,6 L4,12 L8,6 L14,12 L12,22 H-12 Z" fill="#f6efe0" ' + S + '/><circle cx="0" cy="-2" r="11" fill="#f2d94c" ' + S + '/><path d="M8,-3 L16,0 L8,2 Z" fill="#f2a33a" ' + S + '/><circle cx="3" cy="-5" r="1.6" fill="' + I + '"/>';
  if (k === "fledgling") return '<ellipse cx="0" cy="6" rx="15" ry="11" fill="#c9b27a" ' + S + '/><circle cx="14" cy="-6" r="8" fill="#c9b27a" ' + S + '/><path d="M20,-7 L29,-4 L20,-2 Z" fill="#f2a33a" ' + S + '/><circle cx="16" cy="-8" r="1.5" fill="' + I + '"/><path d="M-6,6 Q2,-6 10,6" fill="#a8935c" ' + S + '/><path d="M-3,16 V22 M5,16 V22" fill="none" ' + S + "/>";
  if (k === "spawn") {
    let s = "";
    [[-14, 4], [-2, 10], [10, 2], [-8, -8], [4, -6], [16, 12], [-18, 14]].forEach(function (c) { s += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="7" fill="#dfeee8" ' + S + '/><circle cx="' + c[0] + '" cy="' + c[1] + '" r="2.6" fill="#1d2b3a"/>'; });
    return s;
  }
  if (k === "tadpole") return '<path d="M-6,0 Q-26,-12 -34,6 Q-26,2 -8,8" fill="#5a7a4a" ' + S + '/><ellipse cx="6" cy="2" rx="16" ry="11" fill="#6a8a58" ' + S + '/><circle cx="14" cy="-3" r="2" fill="' + I + '"/>';
  if (k === "tadpole4") return '<path d="M-14,2 Q-30,-8 -38,8 Q-28,4 -16,8" fill="#5a7a4a" ' + S + '/><ellipse cx="4" cy="2" rx="16" ry="11" fill="#6a8a58" ' + S + '/><circle cx="12" cy="-3" r="2" fill="' + I + '"/><path d="M-4,10 L-10,20 L-4,22 M8,10 L14,20 L8,22" fill="none" ' + S + "/>";
  if (k === "pupa") return '<path d="M0,-26 V-14" stroke="#6b4a2a" stroke-width="3"/><ellipse cx="0" cy="4" rx="10" ry="19" fill="#b58f55" ' + S + '/><path d="M-9,-4 H9 M-10,4 H10 M-9,12 H9" fill="none" ' + S + "/>";
  if (k === "butterfly") return '<path d="M0,-2 Q-22,-24 -28,-6 Q-26,10 0,4 Z" fill="#e86f9a" ' + S + '/><path d="M0,-2 Q22,-24 28,-6 Q26,10 0,4 Z" fill="#e86f9a" ' + S + '/><path d="M0,4 Q-16,22 -8,20 Q-2,16 0,6 M0,4 Q16,22 8,20 Q2,16 0,6" fill="#f2a33a" ' + S + '/><ellipse cx="0" cy="3" rx="3" ry="13" fill="' + I + '"/><path d="M-1,-10 Q-6,-20 -10,-20 M1,-10 Q6,-20 10,-20" fill="none" ' + S + "/>";
  if (k === "youngmam") return '<g transform="scale(.82)">' + gkAni("mammal") + "</g>";
  if (k === "babymam") return '<g transform="scale(.6)">' + gkAni("mammal") + "</g>";
  if (k === "seed") return '<ellipse cx="0" cy="8" rx="9" ry="13" fill="#8a5a2b" ' + S + '/><path d="M-3,0 q3,-4 6,0" fill="none" stroke="#c9a46b" stroke-width="2" stroke-linecap="round"/>';
  if (k === "seedling") return '<path d="M-20,22 H20" stroke="#6b4a2a" stroke-width="5" stroke-linecap="round"/><path d="M0,22 V4" fill="none" ' + S + '/><path d="M0,10 Q-14,8 -16,-2 Q-2,-2 0,10 Z" fill="#7fc15a" ' + S + '/><path d="M0,6 Q12,4 14,-6 Q2,-6 0,6 Z" fill="#7fc15a" ' + S + "/>";
  if (k === "bulb") return '<path d="M-14,22 H14" stroke="#6b4a2a" stroke-width="4" stroke-linecap="round"/><path d="M0,-12 Q-14,2 -10,16 Q0,22 10,16 Q14,2 0,-12 Z" fill="#f2ead2" ' + S + '/><path d="M0,-12 V-24" fill="none" ' + S + '/><path d="M-4,4 q-2,8 0,12 M4,4 q2,8 0,12" fill="none" ' + S + '/><path d="M-4,20 v6 M0,20 v7 M4,20 v6" fill="none" stroke="#b58f55" stroke-width="1.5"/>';
  if (k === "tuber") return '<ellipse cx="-4" cy="8" rx="16" ry="10" fill="#c9a46b" ' + S + '/><ellipse cx="14" cy="4" rx="9" ry="7" fill="#c9a46b" ' + S + '/><circle cx="-8" cy="6" r="1.2" fill="#8a6a3a"/><circle cx="2" cy="12" r="1.2" fill="#8a6a3a"/><path d="M14,-2 q2,-8 6,-10" fill="none" stroke="#7fc15a" stroke-width="2.5" stroke-linecap="round"/>';
  if (k === "runner") return '<path d="M-34,22 H34" stroke="#6b4a2a" stroke-width="3"/><g transform="translate(-22,0) scale(.7)">' + gkAni("flower") + '</g><path d="M-20,18 Q0,2 20,18" fill="none" stroke="#7fc15a" stroke-width="2.5"/><g transform="translate(22,6) scale(.45)">' + gkAni("sapling") + "</g>";
  if (k === "cutting") return '<rect x="-12" y="-4" width="24" height="26" rx="3" fill="#dfeef6" ' + S + '/><rect x="-12" y="6" width="24" height="16" fill="#9fd3e6" ' + S + '/><path d="M0,-18 V14" fill="none" ' + S + '/><path d="M0,-12 Q-12,-14 -14,-22 Q-2,-22 0,-12 Z" fill="#7fc15a" ' + S + '/><path d="M0,-12 Q12,-14 14,-22 Q2,-22 0,-12 Z" fill="#7fc15a" ' + S + '/><path d="M0,14 q-6,6 -8,8 M0,14 q6,6 8,8" fill="none" stroke="#b58f55" stroke-width="1.5"/>';
  if (k === "parentplant") return '<g transform="scale(1.1)">' + gkAni("flower") + "</g>";
  if (k === "fruit") return '<circle cx="0" cy="8" r="13" fill="#d84a3a" ' + S + '/><path d="M0,-5 q4,-6 8,-7" fill="none" ' + S + '/><circle cx="-4" cy="6" r="1.2" fill="#f6efe0"/><circle cx="3" cy="12" r="1.2" fill="#f6efe0"/><circle cx="4" cy="3" r="1.2" fill="#f6efe0"/>';
  if (k.indexOf("p-") === 0) return g5Person(k.slice(2));
  return gkAni2(k);
}

// A chain of life stages with arrows. items [{k, label, sub}], hl = index to highlight, noArrows hides arrows.
function g5Chain(cap, items, hl, noArrows) {
  const n = items.length;
  const gap = 380 / n;
  const sc = n === 1 ? 1.8 : n === 2 ? 1.5 : n === 3 ? 1.15 : n === 4 ? 0.98 : n === 5 ? 0.82 : 0.7;
  const labY = Math.max(150, Math.round(104 + 28 * sc + 8));
  let s = tpBg(cap, "#eaf1f4", "#e3ecd4");
  const tot = noArrows ? n : 2 * n - 1;
  items.forEach(function (it, i) {
    const cx = 10 + gap * (i + 0.5);
    if (hl === i) s += '<ellipse cx="' + cx + '" cy="' + (104 + 4 * sc) + '" rx="' + (gap / 2 - 4) + '" ry="' + (36 * sc) + '" fill="#f2e08a" opacity=".55"/>';
    const seq = noArrows ? i : 2 * i;
    s += '<g data-seq="' + seq + "/" + tot + '" data-rise="8" data-ms="520"><g transform="translate(' + cx + "," + (it.k.indexOf("p-") === 0 ? 96 : 104) + ") scale(" + (it.k.indexOf("p-") === 0 ? sc * 1.45 : sc) + ')">' + g5Ani(it.k) + "</g>";
    s += '<text class="svgt" x="' + cx + '" y="' + labY + '" text-anchor="middle" style="font-size:' + (n > 4 ? 10.5 : n > 3 ? 12 : 13) + 'px">' + it.label + "</text>";
    if (it.sub) s += '<text class="svgt" x="' + cx + '" y="' + (labY + 15) + '" text-anchor="middle" style="font-size:' + (n > 4 ? 9 : 10.5) + 'px">' + it.sub + "</text>";
    s += "</g>";
    if (!noArrows && i < n - 1) {
      const x1 = cx + gap / 2 - 14, x2 = cx + gap / 2 + 4;
      s += '<g data-seq="' + (2 * i + 1) + "/" + tot + '" data-rise="0" data-ms="420"><path d="M' + x1 + ",104 L" + x2 + ',104" stroke="' + INK + '" stroke-width="2.6" fill="none"/><path d="M' + (x2 - 6) + ",98 L" + (x2 + 2) + ",104 L" + (x2 - 6) + ',110" stroke="' + INK + '" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>';
    }
  });
  return s + kCap(cap);
}

// Flower diagram. step 0 parts only, 1 pollen on the stigma, 2 pollen has reached the ovary, 3 seeds in the ovary. hl = part name to glow.
function g5Flower(cap, step, hl) {
  const I = "#1d2b3a";
  const S = 'stroke="' + I + '" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';
  let s = tpBg(cap, "#eaf1f4", "#e3ecd4");
  const glow = function (cx, cy, r) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#f2e08a" opacity=".75"/>'; };
  if (hl === "anther") s += glow(166, 74, 17) + glow(234, 74, 17);
  if (hl === "stigma") s += glow(200, 62, 15);
  if (hl === "ovary") s += glow(200, 130, 25);
  if (hl === "petal") s += glow(150, 112, 26) + glow(250, 112, 26);
  s += '<path d="M200,142 V204" stroke="#4f9a3a" stroke-width="5" fill="none"/><path d="M200,182 Q172,176 166,160 Q190,160 200,182 Z" fill="#6aa84f" ' + S + "/>";
  s += '<ellipse cx="150" cy="112" rx="28" ry="14" transform="rotate(-25 150 112)" fill="#e86f9a" ' + S + '/><ellipse cx="250" cy="112" rx="28" ry="14" transform="rotate(25 250 112)" fill="#e86f9a" ' + S + "/>";
  s += '<path d="M192,128 Q176,104 168,80 M208,128 Q224,104 232,80" fill="none" ' + S + '/><ellipse cx="166" cy="74" rx="8" ry="5.5" fill="#f2c94c" ' + S + '/><ellipse cx="234" cy="74" rx="8" ry="5.5" fill="#f2c94c" ' + S + "/>";
  s += '<path d="M200,116 V68" fill="none" ' + S + '/><circle cx="200" cy="64" r="6.5" fill="#c8761f" ' + S + '/><ellipse cx="200" cy="130" rx="15" ry="14" fill="#9ccf6a" ' + S + "/>";
  if (step >= 1) s += '<circle cx="196" cy="60" r="2.2" fill="#f2c94c"/><circle cx="203" cy="58" r="2.2" fill="#f2c94c"/><circle cx="200" cy="64" r="2.2" fill="#f2c94c"/>';
  if (step === 2) s += '<path d="M200,70 V114" stroke="#f2c94c" stroke-width="2.5" stroke-dasharray="3 4" fill="none"/><circle cx="200" cy="124" r="3" fill="#f2c94c"/><circle cx="195" cy="131" r="3" fill="#f2c94c"/>';
  if (step >= 3) s += '<ellipse cx="195" cy="126" rx="3" ry="4.5" fill="#8a5a2b"/><ellipse cx="205" cy="126" rx="3" ry="4.5" fill="#8a5a2b"/><ellipse cx="200" cy="135" rx="3" ry="4.5" fill="#8a5a2b"/>';
  const lab = function (txt, x, y, x1, y1, anchor) {
    return '<path d="M' + x1 + "," + y1 + " L" + (anchor === "end" ? x + 4 : x - 4) + "," + (y - 4) + '" stroke="' + I + '" stroke-width="1.2" fill="none"/><text class="svgt" x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" style="font-size:13px">' + txt + "</text>";
  };
  s += lab("anther", 142, 64, 160, 72, "end") + lab("stigma", 262, 56, 206, 62, "start") + lab("ovary", 262, 150, 214, 133, "start") + lab("petal", 98, 140, 128, 118, "end");
  return s + kCap(cap);
}
