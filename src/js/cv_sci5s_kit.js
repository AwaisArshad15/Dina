// Science Year 5 space kit: icons, orbit, day and night, Moon phases. Prefix g5s. Function declarations only at load time.

function g5sIcon(k) {
  const I = "#1d2b3a";
  const S = 'stroke="' + I + '" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';
  if (k === "sun") { let r = ""; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; r += '<path d="M' + (Math.cos(a) * 24).toFixed(1) + "," + (Math.sin(a) * 24).toFixed(1) + " L" + (Math.cos(a) * 32).toFixed(1) + "," + (Math.sin(a) * 32).toFixed(1) + '" stroke="#f0b429" stroke-width="3" stroke-linecap="round"/>'; } return r + '<circle r="20" fill="#f7c948" ' + S + "/>"; }
  if (k === "earth") return '<circle r="20" fill="#4f8fd0" ' + S + '/><path d="M-10,-8 Q-2,-16 6,-8 Q10,0 2,4 Q-6,6 -10,-2 Z M8,8 Q14,6 14,12 Q10,16 6,12 Z" fill="#6aa86a"/>';
  if (k === "moon") return '<circle r="16" fill="#d9d9d2" ' + S + '/><circle cx="-5" cy="-4" r="3" fill="#bdbdb4"/><circle cx="5" cy="5" r="4" fill="#bdbdb4"/><circle cx="6" cy="-7" r="2" fill="#bdbdb4"/>';
  if (k === "newmoon") return '<circle r="16" fill="#2b3442" ' + S + "/>";
  if (k === "crescent") return '<circle r="16" fill="#2b3442" ' + S + '/><path d="M6,-14.8 A16,16 0 1 1 6,14.8 A12,16 0 1 0 6,-14.8 Z" fill="#e8e8e0"/>';
  if (k === "half") return '<circle r="16" fill="#2b3442" ' + S + '/><path d="M0,-16 A16,16 0 0 1 0,16 Z" fill="#e8e8e0"/>';
  if (k === "gibbous") return '<circle r="16" fill="#2b3442" ' + S + '/><path d="M0,-16 A16,16 0 0 1 0,16 A9,16 0 0 1 0,-16 Z" fill="#e8e8e0"/>';
  if (k === "fullmoon") return '<circle r="16" fill="#eeeee6" ' + S + '/><circle cx="-5" cy="-4" r="3" fill="#d2d2c8"/><circle cx="5" cy="5" r="4" fill="#d2d2c8"/>';
  if (k === "torch") return '<rect x="-22" y="-8" width="30" height="16" rx="3" fill="#6b7a8c" ' + S + '/><path d="M8,-10 L22,-18 V18 L8,10 Z" fill="#f7c948" ' + S + '/>';
  if (k === "kid") return '<circle cy="-18" r="7" fill="#f1c9a0" ' + S + '/><rect x="-8" y="-10" width="16" height="22" rx="4" fill="#8a4a9e" ' + S + '/><path d="M-5,12 V24 M5,12 V24" ' + S + "/>";
  if (k === "tree") return '<rect x="-3" y="4" width="6" height="18" fill="#8a5a33" ' + S + '/><circle cy="-8" r="15" fill="#6aa86a" ' + S + "/>";
  if (k === "shadow") return '<ellipse rx="26" ry="5" fill="#1d2b3a" opacity=".35"/>';
  if (k === "mercury") return '<circle r="8" fill="#9a9a9a" ' + S + "/>";
  if (k === "venus") return '<circle r="12" fill="#e0b46a" ' + S + "/>";
  if (k === "mars") return '<circle r="10" fill="#c4553a" ' + S + "/>";
  if (k === "jupiter") return '<circle r="22" fill="#d9a877" ' + S + '/><path d="M-20,-6 H20 M-21,6 H21" stroke="#b9855a" stroke-width="3"/>';
  if (k === "saturn") return '<ellipse rx="30" ry="7" fill="none" stroke="#c9b27a" stroke-width="4"/><circle r="15" fill="#e3cc8c" ' + S + '/>';
  if (k === "uranus") return '<circle r="14" fill="#8fd3d8" ' + S + "/>";
  if (k === "neptune") return '<circle r="14" fill="#3f68c8" ' + S + "/>";
  if (k === "planet") return '<circle r="14" fill="#c4a0d6" ' + S + "/>";
  return "";
}

function g5sRow(cap, items, hl, arrows) {
  const n = items.length;
  const gap = 380 / n;
  const sc = n <= 2 ? 1.5 : n === 3 ? 1.2 : n === 4 ? 1.0 : n === 5 ? 0.85 : n <= 6 ? 0.72 : 0.55;
  const labY = Math.round(104 + 34 * sc + 12);
  let s = tpBg(cap, "#1f2a44", "#2b3652");
  const tot = arrows ? 2 * n - 1 : n;
  items.forEach(function (it, i) {
    const cx = 10 + gap * (i + 0.5);
    if (hl === i) s += '<ellipse cx="' + cx + '" cy="104" rx="' + (gap / 2 - 3) + '" ry="' + (36 * sc) + '" fill="#f2e08a" opacity=".3"/>';
    s += '<g data-seq="' + (arrows ? 2 * i : i) + "/" + tot + '" data-rise="8" data-ms="500"><g transform="translate(' + cx + ",104) scale(" + sc + ')">' + g5sIcon(it.k) + "</g>";
    s += '<text x="' + cx + '" y="' + labY + '" text-anchor="middle" fill="#f4f1e6" font-weight="700" style="font-size:' + (n > 6 ? 9 : n > 4 ? 10.5 : 13) + 'px">' + it.label + "</text>";
    if (it.sub) s += '<text x="' + cx + '" y="' + (labY + 14) + '" text-anchor="middle" fill="#cfd6e6" style="font-size:' + (n > 4 ? 9 : 10.5) + 'px">' + it.sub + "</text>";
    s += "</g>";
    if (arrows && i < n - 1) {
      const x2 = cx + gap / 2 + 4;
      s += '<g data-seq="' + (2 * i + 1) + "/" + tot + '" data-rise="0" data-ms="420"><path d="M' + (x2 - 18) + ",104 L" + x2 + ',104" stroke="#f4f1e6" stroke-width="2.6" fill="none"/><path d="M' + (x2 - 7) + ",98 L" + x2 + ",104 L" + (x2 - 7) + ',110" stroke="#f4f1e6" stroke-width="2.6" fill="none"/></g>';
    }
  });
  return s + kCap(cap);
}

// Orbit: Sun in the middle, ring, planet at angle step (0..3). Optional moon ring round the planet when moon is true.
function g5sOrbit(cap, step, moon) {
  const ang = [200, 290, 20, 110][step % 4] * Math.PI / 180;
  const px = 200 + Math.cos(ang) * 78, py = 104 + Math.sin(ang) * 58;
  let s = tpBg(cap, "#1f2a44", "#2b3652");
  s += '<ellipse cx="200" cy="104" rx="78" ry="58" fill="none" stroke="#8fa0c4" stroke-width="1.5" stroke-dasharray="4 4"/>';
  s += '<g transform="translate(200,104) scale(.8)">' + g5sIcon("sun") + "</g>";
  s += '<g data-seq="0/1" data-rise="0" data-ms="500"><g transform="translate(' + px.toFixed(1) + "," + py.toFixed(1) + ') scale(.9)">' + g5sIcon("earth") + "</g>";
  if (moon) {
    s += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="30" fill="none" stroke="#8fa0c4" stroke-width="1" stroke-dasharray="2 3"/>';
    s += '<g transform="translate(' + (px + 30).toFixed(1) + "," + py.toFixed(1) + ') scale(.45)">' + g5sIcon("moon") + "</g>";
  }
  s += "</g>";
  s += '<text x="200" y="176" text-anchor="middle" fill="#cfd6e6" style="font-size:11px">Not to scale. Planets orbit anticlockwise.</text>';
  return s + kCap(cap);
}

// Day and night: Earth with a torch on the left. rot 0..3 turns the person around. Lit half is the left.
function g5sDay(cap, rot) {
  const pos = [[-1, 0], [0, -1], [1, 0], [0, 1]][rot % 4];
  const px = 240 + pos[0] * 36, py = 104 + pos[1] * 36;
  let s = tpBg(cap, "#1f2a44", "#2b3652");
  s += '<g transform="translate(56,104) scale(1.6)">' + g5sIcon("torch") + "</g>";
  s += '<path d="M90,70 L240,40 M90,138 L240,168" stroke="#f7c948" stroke-width="1.5" opacity=".5"/>';
  s += '<circle cx="240" cy="104" r="46" fill="#243a66"/><path d="M240,58 A46,46 0 0 0 240,150 Z" fill="#6aa8e0"/><circle cx="240" cy="104" r="46" fill="none" stroke="#f4f1e6" stroke-width="2"/>';
  s += '<path d="M240,50 V158" stroke="#f4f1e6" stroke-width="1.5" stroke-dasharray="3 3"/>';
  s += '<g data-seq="0/1" data-rise="0" data-ms="500"><circle cx="' + px + '" cy="' + py + '" r="6" fill="#f1c9a0" stroke="#1d2b3a" stroke-width="1.4"/></g>';
  s += '<text x="170" y="196" text-anchor="middle" fill="#cfd6e6" style="font-size:11px">Lit side: day. Dark side: night.</text>';
  return s + kCap(cap);
}
