// Science Year 5 forces kit: gravity, resistance, levers, pulleys, gears. Prefix g5f. Function declarations only at load time.

function g5fArrow(x1, y1, x2, y2, col) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const hx = function (d) { return (x2 - 9 * Math.cos(a + d)).toFixed(1); };
  const hy = function (d) { return (y2 - 9 * Math.sin(a + d)).toFixed(1); };
  return '<path d="M' + x1 + "," + y1 + " L" + x2 + "," + y2 + '" stroke="' + col + '" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M' + hx(0.5) + "," + hy(0.5) + " L" + x2 + "," + y2 + " L" + hx(-0.5) + "," + hy(-0.5) + '" stroke="' + col + '" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
}

function g5fGearPath(r, teeth) {
  const n = teeth * 2;
  let d = "";
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * 2 * Math.PI, a1 = ((i + 0.5) / n) * 2 * Math.PI;
    const ro = i % 2 === 0 ? r + 7 : r - 1;
    const p0 = [ro * Math.cos(a0), ro * Math.sin(a0)], p1 = [ro * Math.cos(a1), ro * Math.sin(a1)];
    d += (i === 0 ? "M" : "L") + p0[0].toFixed(1) + "," + p0[1].toFixed(1) + " L" + p1[0].toFixed(1) + "," + p1[1].toFixed(1) + " ";
  }
  return d + "Z";
}

function g5fIcon(k) {
  const I = "#1d2b3a";
  const S = 'stroke="' + I + '" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';
  if (k === "apple") return '<path d="M0,-14 Q-22,-20 -20,4 Q-18,24 -6,22 Q0,20 6,22 Q18,24 20,4 Q22,-20 0,-14 Z" fill="#d94a3a" ' + S + '/><path d="M0,-14 Q2,-24 8,-26" fill="none" ' + S + '/><path d="M2,-20 Q12,-28 18,-20 Q10,-14 2,-20 Z" fill="#5da85a" ' + S + "/>";
  if (k === "ball") return '<circle cx="0" cy="0" r="20" fill="#f2b84b" ' + S + '/><path d="M-18,-6 Q0,6 18,-6 M-12,14 Q0,-2 12,14" fill="none" ' + S + "/>";
  if (k === "bottle") return '<path d="M-6,-28 H6 V-18 L14,-10 V24 H-14 V-10 L-6,-18 Z" fill="#7fb9d8" ' + S + '/><rect x="-6" y="-34" width="12" height="7" rx="2" fill="#8fa3b8" ' + S + "/>";
  if (k === "bottlehalf") return '<path d="M-6,-28 H6 V-18 L14,-10 V24 H-14 V-10 L-6,-18 Z" fill="#f4fafd" ' + S + '/><path d="M-14,4 H14 V24 H-14 Z" fill="#7fb9d8" ' + S + '/><rect x="-6" y="-34" width="12" height="7" rx="2" fill="#8fa3b8" ' + S + "/>";
  if (k === "parachute") return '<path d="M-26,-4 Q-26,-30 0,-30 Q26,-30 26,-4 Q13,-10 0,-4 Q-13,-10 -26,-4 Z" fill="#e0693a" ' + S + '/><path d="M-26,-4 L0,22 M26,-4 L0,22 M0,-4 L0,22" fill="none" ' + S + '/><circle cx="0" cy="26" r="4" fill="#f2c9a0" ' + S + "/>";
  if (k === "heli") return '<ellipse cx="0" cy="4" rx="18" ry="11" fill="#5a7fc4" ' + S + '/><path d="M-26,-12 H26 M0,-12 V-6 M18,4 H34 M34,-2 V10" fill="none" ' + S + '/><path d="M-12,24 H12" ' + S + "/>";
  if (k === "sub") return '<ellipse cx="0" cy="8" rx="28" ry="11" fill="#e0b84b" ' + S + '/><rect x="-5" y="-6" width="10" height="12" rx="2" fill="#e0b84b" ' + S + '/><circle cx="-12" cy="8" r="3" fill="#f4fafd" ' + S + '/><circle cx="0" cy="8" r="3" fill="#f4fafd" ' + S + "/>";
  if (k === "rough") return '<rect x="-28" y="-8" width="56" height="18" rx="2" fill="#a39280" ' + S + '/><path d="M-26,-8 l3,-5 l3,5 l3,-5 l3,5 l3,-5 l3,5 l3,-5 l3,5 l3,-5 l3,5 l3,-5 l3,5 l3,-5 l3,5" fill="none" ' + S + "/>";
  if (k === "smooth") return '<rect x="-28" y="-8" width="56" height="18" rx="6" fill="#cfe9f5" ' + S + '/><path d="M-18,-3 H6" stroke="#fff" stroke-width="3" stroke-linecap="round"/>';
  if (k === "shoe") return '<path d="M-26,10 V-6 Q-24,-12 -14,-10 L2,-2 Q22,0 26,10 Z" fill="#6f8f6a" ' + S + '/><path d="M-26,10 H26" ' + S + '/><path d="M-22,14 H24" stroke="' + I + '" stroke-width="3" stroke-dasharray="3 3"/>';
  if (k === "meter") return '<rect x="-7" y="-30" width="14" height="40" rx="4" fill="#f4fafd" ' + S + '/><path d="M0,10 L0,18" ' + S + '/><circle cx="0" cy="24" r="6" fill="#8fa3b8" ' + S + '/><path d="M-4,-20 H4 M-4,-12 H4 M-4,-4 H4" ' + S + "/>";
  if (k === "box") return '<rect x="-20" y="-16" width="40" height="32" rx="3" fill="#c98f4c" ' + S + '/><path d="M-20,-4 H20" ' + S + "/>";
  if (k === "seesaw") return '<path d="M-30,-6 H30" stroke="' + I + '" stroke-width="5" stroke-linecap="round"/><path d="M0,-2 L-12,20 H12 Z" fill="#e0b84b" ' + S + "/>";
  if (k === "lever") return '<path d="M-30,8 L26,-10" stroke="' + I + '" stroke-width="5" stroke-linecap="round"/><path d="M-6,4 L-14,20 H2 Z" fill="#e0b84b" ' + S + '/><rect x="-32" y="-8" width="14" height="14" rx="2" fill="#c98f4c" ' + S + "/>";
  if (k === "pulleyicon") return '<circle cx="0" cy="-6" r="14" fill="#c5ccd4" ' + S + '/><circle cx="0" cy="-6" r="4" fill="' + I + '"/><path d="M-14,-6 V22 M14,-6 V22" fill="none" ' + S + '/><rect x="-24" y="22" width="20" height="12" rx="2" fill="#c98f4c" ' + S + "/>";
  if (k === "gearicon") return '<path transform="translate(0,0)" d="' + g5fGearPath(18, 8) + '" fill="#c5ccd4" ' + S + '/><circle cx="0" cy="0" r="5" fill="' + I + '"/>';
  if (k === "lift") return '<rect x="-18" y="-26" width="36" height="52" rx="3" fill="#dfe6ea" ' + S + '/><path d="M0,-26 V26" ' + S + '/><path d="M-10,-6 L-4,-12 L2,-6 M6,6 L12,12 L18,6" transform="translate(-4,0)" fill="none" ' + S + "/>";
  if (k === "garage") return '<rect x="-26" y="-22" width="52" height="46" rx="2" fill="#dfe6ea" ' + S + '/><path d="M-26,-10 H26 M-26,2 H26 M-26,14 H26" ' + S + "/>";
  return g5cIcon(k);
}

// Row of force icons with labels. items [{k,label,sub}], hl = highlighted index, arrows if true.
function g5fRow(cap, items, hl, arrows) {
  const n = items.length;
  const gap = 380 / n;
  const sc = n <= 2 ? 1.5 : n === 3 ? 1.2 : n === 4 ? 1.0 : n === 5 ? 0.85 : 0.72;
  const labY = Math.round(104 + 30 * sc + 10);
  let s = tpBg(cap, "#eaf1f4", "#e3ecd4");
  const tot = arrows ? 2 * n - 1 : n;
  items.forEach(function (it, i) {
    const cx = 10 + gap * (i + 0.5);
    if (hl === i) s += '<ellipse cx="' + cx + '" cy="104" rx="' + (gap / 2 - 3) + '" ry="' + (34 * sc) + '" fill="#f2e08a" opacity=".55"/>';
    s += '<g data-seq="' + (arrows ? 2 * i : i) + "/" + tot + '" data-rise="8" data-ms="500"><g transform="translate(' + cx + ",104) scale(" + sc + ')">' + g5fIcon(it.k) + "</g>";
    s += '<text class="svgt" x="' + cx + '" y="' + labY + '" text-anchor="middle" style="font-size:' + (n > 4 ? 10.5 : 13) + 'px">' + it.label + "</text>";
    if (it.sub) s += '<text class="svgt" x="' + cx + '" y="' + (labY + 15) + '" text-anchor="middle" style="font-size:' + (n > 4 ? 9 : 10.5) + 'px">' + it.sub + "</text>";
    s += "</g>";
    if (arrows && i < n - 1) {
      const x2 = cx + gap / 2 + 4;
      s += '<g data-seq="' + (2 * i + 1) + "/" + tot + '" data-rise="0" data-ms="420">' + g5fArrow(x2 - 18, 104, x2, 104, INK) + "</g>";
    }
  });
  return s + kCap(cap);
}

// Falling object. step 0 held, 1 falling with arrow, 2 on the ground.
function g5fFall(cap, step) {
  let s = tpBg(cap, "#eaf1f4", "#e3ecd4");
  const ys = [40, 84, 132];
  const y = ys[step];
  if (step === 0) s += '<path d="M200,18 V28" stroke="' + INK + '" stroke-width="3"/><path d="M186,18 H214" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>';
  s += '<g transform="translate(200,' + y + ')">' + g5fIcon("apple") + "</g>";
  if (step === 1) {
    s += g5fArrow(262, 56, 262, 120, "#d94a3a");
    s += '<text class="svgt" x="274" y="92" style="font-size:12px">Gravity pulls down</text>';
  }
  if (step === 0) s += '<text class="svgt" x="236" y="46" style="font-size:12px">Held up</text>';
  if (step === 2) s += '<text class="svgt" x="236" y="140" style="font-size:12px">Supported by the ground</text>';
  s += '<path d="M60,158 H340" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
  return s + kCap(cap);
}

// Lever. pos 0 pivot near load, 1 middle, 2 near effort.
function g5fLever(cap, pos) {
  const px = [110, 200, 290][pos];
  let s = tpBg(cap, "#eaf1f4", "#e3ecd4");
  s += '<path d="M50,122 H350" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>';
  s += '<path d="M' + px + ",126 L" + (px - 20) + ",162 H" + (px + 20) + ' Z" fill="#e0b84b" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>';
  s += '<g transform="translate(70,98)">' + g5fIcon("box") + "</g>";
  s += g5fArrow(340, 70, 340, 112, "#d94a3a");
  s += '<text class="svgt" x="70" y="62" text-anchor="middle" style="font-size:13px">Load</text>';
  s += '<text class="svgt" x="340" y="62" text-anchor="middle" style="font-size:13px">Effort</text>';
  s += '<text class="svgt" x="' + px + '" y="178" text-anchor="middle" style="font-size:13px">Pivot</text>';
  return s + kCap(cap);
}

// Pulley. kind 0 wheel on the ceiling, 1 wheel on a pole.
function g5fPulley(cap, kind) {
  let s = tpBg(cap, "#eaf1f4", "#e3ecd4");
  if (kind === 0) {
    s += '<path d="M120,42 H280" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/><path d="M200,42 V56" stroke="' + INK + '" stroke-width="3"/>';
  } else {
    s += '<path d="M120,160 V44 H200 V56" stroke="' + INK + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
  }
  s += '<circle cx="200" cy="72" r="16" fill="#c5ccd4" stroke="' + INK + '" stroke-width="2"/><circle cx="200" cy="72" r="4" fill="' + INK + '"/>';
  s += '<path d="M184,72 V138 M216,72 V120" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
  s += '<g transform="translate(182,152)">' + g5fIcon("box") + "</g>";
  s += g5fArrow(216, 122, 216, 160, "#d94a3a");
  s += '<text class="svgt" x="150" y="190" text-anchor="middle" style="font-size:13px">Load</text>';
  s += '<text class="svgt" x="250" y="150" style="font-size:13px">Effort</text>';
  return s + kCap(cap);
}

// Gears. mode 0 equal gears, 1 small turns large, 2 large turns small.
function g5fGears(cap, mode) {
  let s = tpBg(cap, "#eaf1f4", "#e3ecd4");
  const rs = mode === 0 ? [40, 40] : mode === 1 ? [26, 52] : [52, 26];
  const ts = mode === 0 ? [10, 10] : mode === 1 ? [7, 14] : [14, 7];
  const x1 = 200 - (rs[0] + rs[1] + 6) / 2 + rs[0] - 4 + 4;
  const x2 = x1 + rs[0] + rs[1] + 6;
  s += '<g transform="translate(' + x1 + ',96)"><path d="' + g5fGearPath(rs[0], ts[0]) + '" fill="#c5ccd4" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/><circle r="6" fill="' + INK + '"/></g>';
  s += '<g transform="translate(' + x2 + ',96) rotate(' + (180 / ts[1]) + ')"><path d="' + g5fGearPath(rs[1], ts[1]) + '" fill="#aab9c8" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/><circle r="6" fill="' + INK + '"/></g>';
  s += '<path d="M' + (x1 - 14) + ",74 A18,18 0 0 1 " + (x1 + 14) + ',74" stroke="#d94a3a" stroke-width="3" fill="none"/>' + g5fArrow(x1 + 10, 72, x1 + 16, 80, "#d94a3a");
  s += '<path d="M' + (x2 + 14) + ",118 A18,18 0 0 1 " + (x2 - 14) + ',118" stroke="#3a6fd9" stroke-width="3" fill="none"/>' + g5fArrow(x2 - 10, 120, x2 - 16, 112, "#3a6fd9");
  const lab = mode === 0 ? ["Gear A", "Gear B"] : mode === 1 ? ["Small gear", "Large gear"] : ["Large gear", "Small gear"];
  s += '<text class="svgt" x="' + x1 + '" y="172" text-anchor="middle" style="font-size:12px">' + lab[0] + "</text>";
  s += '<text class="svgt" x="' + x2 + '" y="172" text-anchor="middle" style="font-size:12px">' + lab[1] + "</text>";
  return s + kCap(cap);
}
