// A small drawing kit for history pictures: skies, hills, figures, flames, columns, maps.
// Everything is code-drawn SVG. Gentle movement comes from CSS classes (kdrift, kflame, kshim, kglow).

function kid() { kid.n = (kid.n || 0) + 1; return "kg" + kid.n; }

function kGrad(id, stops, horizontal) {
  return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + (horizontal ? 1 : 0) + '" y2="' + (horizontal ? 0 : 1) + '">' +
    stops.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"/>'; }).join("") + "</linearGradient>";
}

// Opens an svg with a sky gradient. Returns the opening markup and a helper for extra gradient ids.
function kScene(cap, top, bottom) {
  const id = kid();
  return '<svg viewBox="0 0 400 210" role="img" aria-label="' + esc(cap) + '"><defs>' + kGrad(id, [[0, top], [1, bottom]]) + "</defs>" +
    '<rect width="400" height="210" rx="8" fill="url(#' + id + ')"/>';
}

function kDefs(html) { return "<defs>" + html + "</defs>"; }

function kCap(cap) {
  const w = Math.min(380, cap.length * 8.4 + 28);
  return '<rect x="' + (200 - w / 2) + '" y="8" width="' + w + '" height="26" rx="13" fill="#fbfbf4" opacity="0.9" stroke="#1d2b3a" stroke-width="1.5"/>' +
    '<text class="svgt" x="200" y="26" text-anchor="middle" style="font-size:15px">' + esc(cap) + "</text></svg>";
}

function kSun(x, y, r, col) {
  col = col || "#f6c944";
  return '<g class="kglow"><circle cx="' + x + '" cy="' + y + '" r="' + r * 2.4 + '" fill="' + col + '" opacity="0.16"/><circle cx="' + x + '" cy="' + y + '" r="' + r * 1.6 + '" fill="' + col + '" opacity="0.26"/></g>' +
    '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + col + '"/>';
}

function kCloud(x, y, s, op) {
  return '<g transform="translate(' + x + "," + y + ") scale(" + s + ')" opacity="' + (op || 0.85) + '"><g class="kdrift"><ellipse cx="0" cy="0" rx="28" ry="8" fill="#fff"/><ellipse cx="-12" cy="-6" rx="13" ry="9" fill="#fff"/><ellipse cx="9" cy="-9" rx="16" ry="11" fill="#fff"/></g></g>';
}

// A rolling ridge line filled down to the bottom.
function kHills(y, amp, seed, fill, stroke) {
  let d = "M0 210V" + y;
  for (let x = 0; x <= 400; x += 8) {
    const yy = y + amp * Math.sin(x * 0.021 + seed) + amp * 0.55 * Math.sin(x * 0.053 + seed * 2.1);
    d += "L" + x + " " + yy.toFixed(1);
  }
  d += "V210Z";
  return '<path d="' + d + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="1.5"' : "") + "/>";
}

function kFlame(x, y, s) {
  return '<g transform="translate(' + x + "," + y + ") scale(" + s + ')"><g class="kflame">' +
    '<path d="M0 0C-9 -8 -7 -19 0 -30C3 -21 9 -16 7 -6C6 -2 3 0 0 0Z" fill="#e8662a"/>' +
    '<path d="M0 0C-5 -4 -4 -11 0 -18C3 -11 6 -8 4 -3Z" fill="#ffd25a"/></g></g>';
}

function kTree(x, y, s, kind) {
  if (kind === "cypress") return '<g transform="translate(' + x + "," + y + ") scale(" + s + ')"><rect x="-2" y="-8" width="4" height="10" fill="#6b4a2f"/><path d="M0 -62C-12 -42 -11 -16 -6 -6H6C11 -16 12 -42 0 -62Z" fill="#2f6b46" stroke="#1d2b3a" stroke-width="1.5"/><path d="M0 -58C-4 -40 -4 -20 -2 -8" stroke="#4d8a5f" stroke-width="2" fill="none"/></g>';
  if (kind === "olive") return '<g transform="translate(' + x + "," + y + ") scale(" + s + ')"><path d="M-2 0C-2 -10 -4 -18 -8 -26L-3 -26C0 -20 2 -12 3 0Z" fill="#6b4a2f"/><ellipse cx="-4" cy="-32" rx="16" ry="9" fill="#7a9a5a" stroke="#1d2b3a" stroke-width="1.4"/><ellipse cx="9" cy="-27" rx="12" ry="7" fill="#8fb06a" stroke="#1d2b3a" stroke-width="1.4"/></g>';
  return '<g transform="translate(' + x + "," + y + ") scale(" + s + ')"><rect x="-2" y="-10" width="4" height="12" fill="#6b4a2f"/><circle cx="0" cy="-22" r="14" fill="#4d8a4a" stroke="#1d2b3a" stroke-width="1.5"/><circle cx="-6" cy="-26" r="6" fill="#6aa65c" opacity=".7"/></g>';
}

// A standing figure. Feet at (x,y). About 76 units tall at s = 1.
// o: skin, hair, robe, trim, dir (1 or -1), pose (down, up, hold), item (spear, torch, jar, basket, shield), hat (helmet, cap, none)
function kFigure(x, y, s, o) {
  o = o || {};
  const skin = o.skin || "#b8764a", hair = o.hair || "#2a1d16", robe = o.robe || "#f2ead6", trim = o.trim || "#c8432f", d = o.dir || 1, ink = "#1d2b3a";
  let g = '<g transform="translate(' + x + "," + y + ") scale(" + s * d + "," + s + ')">';
  g += '<ellipse cx="0" cy="1" rx="13" ry="2.5" fill="#000" opacity=".16"/>';
  if (o.item === "spear") g += '<path d="M15 2L17 -84" stroke="#7a5a3a" stroke-width="2.2"/><path d="M17 -84L14 -92L20 -92Z" fill="#9aa0a6" stroke="' + ink + '" stroke-width="1"/>';
  g += '<g class="mleg" data-hip="-3,-27" data-ph="0"><path d="M-6 -27L-8 -3L-2 -3L0 -27Z" fill="' + skin + '"/><path d="M-10 -3H-1V1H-11Z" fill="#5a3f28"/></g>' +
    '<g class="mleg" data-hip="3,-27" data-ph="1"><path d="M0 -27L2 -3L8 -3L6 -27Z" fill="' + skin + '"/><path d="M1 -3H10V1H0Z" fill="#5a3f28"/></g>';
  g += '<path d="M-10 -54L10 -54L14 -22L-14 -22Z" fill="' + robe + '" stroke="' + ink + '" stroke-width="1.6" stroke-linejoin="round"/>';
  g += '<path d="M-4 -52L-6 -24M3 -52L5 -24M9 -50L11 -26" stroke="' + ink + '" stroke-width="1" opacity=".22"/>';
  g += '<path d="M-11 -40H11" stroke="' + trim + '" stroke-width="3.2"/><path d="M-10 -54L10 -54L9 -50L-9 -50Z" fill="' + trim + '" opacity=".85"/>';
  g += '<path d="M-10 -52L-15 -34" stroke="' + skin + '" stroke-width="4.4" stroke-linecap="round"/>';
  if (o.pose === "up") g += '<path d="M10 -52L19 -70" stroke="' + skin + '" stroke-width="4.4" stroke-linecap="round"/>';
  else if (o.pose === "hold") g += '<path d="M10 -52L18 -40" stroke="' + skin + '" stroke-width="4.4" stroke-linecap="round"/>';
  else g += '<path d="M10 -52L14 -33" stroke="' + skin + '" stroke-width="4.4" stroke-linecap="round"/>';
  if (o.item === "torch") g += '<path d="M19 -70L21 -86" stroke="#6b4a2f" stroke-width="3"/>' + kFlame(21, -86, 0.6);
  if (o.item === "jar") g += '<path d="M15 -46C10 -44 10 -34 14 -30H24C28 -34 28 -44 23 -46Z" fill="#c8761f" stroke="' + ink + '" stroke-width="1.4"/>';
  if (o.item === "basket") g += '<path d="M12 -40H26L24 -30H14Z" fill="#c9a46b" stroke="' + ink + '" stroke-width="1.4"/>';
  if (o.item === "shield") g += '<rect x="9" y="-52" width="14" height="26" rx="3" fill="#b3342a" stroke="' + ink + '" stroke-width="1.6"/><circle cx="16" cy="-39" r="3" fill="#e8c26a"/>';
  g += '<rect x="-3" y="-59" width="6" height="7" fill="' + skin + '"/><circle cx="0" cy="-65" r="8.5" fill="' + skin + '" stroke="' + ink + '" stroke-width="1.6"/>';
  if (o.hat === "helmet") g += '<path d="M-9 -66Q-9 -78 0 -78Q9 -78 9 -66L9 -63L-9 -63Z" fill="#a8adb3" stroke="' + ink + '" stroke-width="1.4"/><path d="M0 -78V-84" stroke="#b3342a" stroke-width="4" stroke-linecap="round"/>';
  else if (o.hat === "cap") g += '<path d="M-9 -66Q-9 -76 0 -76Q9 -76 9 -66Q4 -70 0 -70Q-4 -70 -9 -66Z" fill="' + (o.hatCol || "#d8c9a4") + '" stroke="' + ink + '" stroke-width="1.2"/>';
  else g += '<path d="M-8.5 -66Q-9 -75 0 -75Q9 -75 8.5 -66Q4 -70 0 -70Q-4 -70 -8.5 -66Z" fill="' + hair + '"/>';
  g += '<circle cx="3.6" cy="-65" r="1.1" fill="' + ink + '"/>';
  g += "</g>";
  // o.walk = units the figure walks, in the way it faces, to arrive at (x,y). o.walkMs and o.walkDelay tune it.
  if (o.walk) return '<g class="mwalk" data-walk="' + o.walk + '" data-dir="' + d + '"' + (o.walkMs ? ' data-ms="' + o.walkMs + '"' : "") + (o.walkDelay ? ' data-delay="' + o.walkDelay + '"' : "") + ">" + g + "</g>";
  return g;
}

// A small river boat with a sail, resting with its keel at (x,y). Face right when dir is 1.
function kBoat(x, y, s, dir) {
  return '<g transform="translate(' + x + "," + y + ") scale(" + (s || 1) * (dir || 1) + "," + (s || 1) + ')"><path d="M-13 0Q0 7 13 0L10 -4H-10Z" fill="#8a5a33" stroke="#1d2b3a" stroke-width="1.4" stroke-linejoin="round"/><path d="M0 -4V-24" stroke="#1d2b3a" stroke-width="1.6"/><path d="M1 -23L11 -6H1Z" fill="#fbfbf4" stroke="#1d2b3a" stroke-width="1.3" stroke-linejoin="round"/><path d="M-1 -20L-8 -6H-1Z" fill="#efe3c4" stroke="#1d2b3a" stroke-width="1.1" stroke-linejoin="round"/></g>';
}

// A bird that crosses the sky again and again. Wings flap with CSS.
function kBird(x, y, s, delay) {
  return '<g transform="translate(' + x + "," + y + ") scale(" + (s || 1) + ')"><g class="mfly" style="animation-delay:' + (delay || 0) + 's"><g class="mflap"><path d="M-7 0Q-3.5 -5 0 0Q3.5 -5 7 0" stroke="#1d2b3a" stroke-width="1.5" fill="none" stroke-linecap="round"/></g></g></g>';
}

function kColumn(x, y, w, h, gid) {
  return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="url(#' + gid + ')"/>' +
    '<path d="M' + (x + w * 0.3) + " " + y + "V" + (y + h) + "M" + (x + w * 0.62) + " " + y + "V" + (y + h) + '" stroke="#7a6a4a" stroke-width="0.8" opacity="0.4"/>' +
    '<rect x="' + (x - 2) + '" y="' + (y - 4) + '" width="' + (w + 4) + '" height="4" fill="#efe5cf" stroke="#7a6a4a" stroke-width="0.8"/>';
}

function kPin(x, y, label, anchor) {
  const a = anchor || "start", dx = a === "end" ? -11 : 11;
  return '<ellipse cx="' + x + '" cy="' + (y + 6) + '" rx="6" ry="2" fill="#000" opacity=".2"/><path d="M' + x + " " + (y + 5) + "C" + (x - 9) + " " + (y - 4) + " " + (x - 6) + " " + (y - 13) + " " + x + " " + (y - 13) + "C" + (x + 6) + " " + (y - 13) + " " + (x + 9) + " " + (y - 4) + " " + x + " " + (y + 5) + 'Z" fill="#c8432f" stroke="#1d2b3a" stroke-width="1.6"/><circle cx="' + x + '" cy="' + (y - 6) + '" r="2.4" fill="#fbfbf4"/>' +
    (label ? '<rect x="' + (a === "end" ? x - 11 - label.length * 7.2 - 10 : x + 8) + '" y="' + (y - 16) + '" width="' + (label.length * 7.2 + 10) + '" height="17" rx="8" fill="#fbfbf4" opacity="0.92"/><text class="svgt" x="' + (x + dx + (a === "end" ? -5 : 5)) + '" y="' + (y - 4) + '" text-anchor="' + a + '" style="font-size:12px">' + esc(label) + "</text>" : "");
}

// Sea with soft waves, used behind maps.
function kSea(top, bottom) {
  const id = kid();
  let o = kDefs(kGrad(id, [[0, top || "#9ed0ea"], [1, bottom || "#6fb2d6"]])) + '<rect width="400" height="210" rx="8" fill="url(#' + id + ')"/>';
  for (let i = 0; i < 9; i++) o += '<path class="kshim" style="animation-delay:' + (i * 0.5) + 's" d="M' + (14 + i * 44) + " " + (40 + (i % 4) * 44) + "q10 -5 20 0t20 0" + '" stroke="#fff" stroke-width="1.6" fill="none" opacity="0.5" stroke-linecap="round"/>';
  return o;
}

// Land fill with a pale rim so coasts read well.
function kLand(d, fill) {
  return '<path d="' + d + '" fill="' + (fill || "#e6dcb8") + '" stroke="#f7f0d8" stroke-width="5" stroke-linejoin="round" opacity="0.9"/><path d="' + d + '" fill="' + (fill || "#e6dcb8") + '" stroke="#1d2b3a" stroke-width="1.8" stroke-linejoin="round"/>';
}
