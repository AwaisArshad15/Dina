// Science Year 5 changes kit: icons for burning, rusting, fizzing, cups and thermometers. Prefix g5c. Function declarations only at load time.

function g5cIcon(k) {
  const I = "#1d2b3a";
  const S = 'stroke="' + I + '" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';
  if (k === "nail") return '<rect x="-4" y="-24" width="8" height="46" rx="2" fill="#aab3bd" ' + S + '/><rect x="-12" y="-28" width="24" height="7" rx="3" fill="#c5ccd4" ' + S + '/>';
  if (k === "rustnail") return '<rect x="-4" y="-24" width="8" height="46" rx="2" fill="#b4602e" ' + S + '/><rect x="-12" y="-28" width="24" height="7" rx="3" fill="#c9783c" ' + S + '/><circle cx="-1" cy="-6" r="2" fill="#8a3f1a"/><circle cx="2" cy="8" r="2.4" fill="#8a3f1a"/>';
  if (k === "candle") return '<rect x="-10" y="-6" width="20" height="30" rx="2" fill="#f6efd8" ' + S + '/><path d="M0,-6 V-12" stroke="' + I + '" stroke-width="2"/><path d="M0,-34 Q9,-22 0,-12 Q-9,-22 0,-34 Z" fill="#f5a623" ' + S + '/>';
  if (k === "paper") return '<path d="M-16,-22 H8 L16,-14 V22 H-16 Z" fill="#fbfbf4" ' + S + '/><path d="M-10,-8 H10 M-10,0 H10 M-10,8 H4" stroke="#b8b8b0" stroke-width="1.5"/>';
  if (k === "ash") return '<path d="M-24,16 Q-10,-8 0,-8 Q12,-8 24,16 Z" fill="#6f747a" ' + S + '/><circle cx="-6" cy="8" r="2" fill="#4a4f55"/><circle cx="8" cy="10" r="2" fill="#4a4f55"/>';
  if (k === "smoke") return '<path d="M-6,22 q-12,-12 0,-22 q12,-10 0,-22 M8,22 q-10,-10 0,-18 q10,-8 0,-18" fill="none" stroke="#8a9096" stroke-width="5" stroke-linecap="round" opacity=".7"/>';
  if (k === "cup") return '<path d="M-16,-16 H16 L12,22 H-12 Z" fill="#f4f4f0" ' + S + '/><path d="M-14,-6 H14" stroke="#b8b8b0" stroke-width="1.5"/>';
  if (k === "foamcup") return '<path d="M-16,-16 H16 L12,22 H-12 Z" fill="#f2e6c8" ' + S + '/><path d="M-13,-6 H13 M-12,4 H12" stroke="#d8c598" stroke-width="2"/>';
  if (k === "metalcup") return '<path d="M-16,-16 H16 L12,22 H-12 Z" fill="#c5ccd4" ' + S + '/><path d="M-9,-10 L-7,16" stroke="#fff" stroke-width="3" stroke-linecap="round"/>';
  if (k === "thermo") return '<rect x="-5" y="-28" width="10" height="42" rx="5" fill="#f4fafd" ' + S + '/><circle cx="0" cy="18" r="9" fill="#e04b3a" ' + S + '/><rect x="-2" y="-8" width="4" height="26" fill="#e04b3a"/>';
  if (k === "vinegar") return '<path d="M-8,-26 H8 V-14 L16,-6 V22 H-16 V-6 L-8,-14 Z" fill="#e8d8b0" ' + S + '/><rect x="-8" y="-32" width="16" height="7" rx="2" fill="#8fa3b8" ' + S + "/>";
  if (k === "bicarb") return '<path d="M-16,-10 H16 L12,22 H-12 Z" fill="#f6f6f2" ' + S + '/><rect x="-14" y="-18" width="28" height="9" rx="3" fill="#8fa3b8" ' + S + "/>";
  if (k === "fizz") return '<path d="M-20,-14 L-16,20 Q0,26 16,20 L20,-14" fill="#f4fafd" ' + S + '/><circle cx="-6" cy="-4" r="4" fill="none" ' + S + '/><circle cx="6" cy="-12" r="3" fill="none" ' + S + '/><circle cx="2" cy="6" r="5" fill="none" ' + S + '/><circle cx="-8" cy="12" r="3" fill="none" ' + S + "/>";
  if (k === "bread") return '<path d="M-22,6 Q-24,-16 0,-16 Q24,-16 22,6 V16 H-22 Z" fill="#d9a15a" ' + S + '/>';
  if (k === "dough") return '<ellipse cx="0" cy="6" rx="22" ry="12" fill="#f2e6c8" ' + S + "/>";
  if (k === "ice") return '<rect x="-16" y="-14" width="32" height="30" rx="5" fill="#cfe9f5" opacity=".9" ' + S + '/><path d="M-9,-8 L-3,-4" stroke="#fff" stroke-width="3" stroke-linecap="round"/>';
  if (k === "water") return '<path d="M0,-22 Q16,2 0,18 Q-16,2 0,-22 Z" fill="#7fb9d8" ' + S + "/>";
  if (k === "steam") return '<path d="M-10,20 q-8,-8 0,-16 q8,-8 0,-16 M6,20 q-8,-8 0,-16 q8,-8 0,-16" fill="none" stroke="#8fb5c8" stroke-width="4" stroke-linecap="round"/>';
  return g5mIcon(k);
}

// Row of material icons with labels. items [{k,label,sub}], hl = highlighted index, arrows if arrows true.
function g5cRow(cap, items, hl, arrows) {
  const n = items.length;
  const gap = 380 / n;
  const sc = n <= 2 ? 1.5 : n === 3 ? 1.2 : n === 4 ? 1.0 : n === 5 ? 0.85 : 0.72;
  const labY = Math.round(104 + 30 * sc + 10);
  let s = tpBg(cap, "#eaf1f4", "#e3ecd4");
  const tot = arrows ? 2 * n - 1 : n;
  items.forEach(function (it, i) {
    const cx = 10 + gap * (i + 0.5);
    if (hl === i) s += '<ellipse cx="' + cx + '" cy="104" rx="' + (gap / 2 - 3) + '" ry="' + (34 * sc) + '" fill="#f2e08a" opacity=".55"/>';
    s += '<g data-seq="' + (arrows ? 2 * i : i) + "/" + tot + '" data-rise="8" data-ms="500"><g transform="translate(' + cx + ",104) scale(" + sc + ')">' + g5cIcon(it.k) + "</g>";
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

