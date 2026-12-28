// Shared picture helpers for the topic top-ups (levels 6 to 12 of the older stops). All code-drawn. Prefix tp.

function tpBg(cap, top, ground) {
  return kScene(cap, top || "#f6e8c0", ground || "#fbf2d8");
}

// A rough map: land block, a river or coast stroke, and named dots that appear in turn.
function tpPlaces(cap, pts, opts) {
  opts = opts || {};
  let s = tpBg(cap, opts.sky || "#e4eef4", "#f6efe0") + '<rect x="0" y="44" width="400" height="166" fill="' + (opts.land || "#e8d49c") + '"/>';
  if (opts.sea) s += '<path d="' + opts.sea + '" fill="#6bbbea" opacity=".6"/>';
  if (opts.river) s += river(opts.river, 6);
  pts.forEach(function (p, i) {
    s += '<g data-seq="' + i + "/" + pts.length + '" data-rise="6" data-ms="480"><circle cx="' + p[1] + '" cy="' + p[2] + '" r="8" fill="' + (p[4] || "#c9a06a") + '" stroke="' + INK + '" stroke-width="2"/><text class="svgt" x="' + (p[3] === "l" ? p[1] - 14 : p[1] + 14) + '" y="' + (p[2] + 5) + '" text-anchor="' + (p[3] === "l" ? "end" : "start") + '" style="font-size:13px">' + p[0] + "</text></g>";
  });
  return s + '<text class="svgt" x="392" y="204" text-anchor="end" style="font-size:10px">Not to scale</text>' + kCap(cap);
}

// Labelled cards in a row (2 to 4), each rising in turn.
function tpCards(cap, items, colors) {
  const n = items.length, w = Math.floor(340 / n) - 8;
  colors = colors || ["#2f5fd0", "#17856b", "#8a4a9e", "#c8761f"];
  let s = tpBg(cap, "#f3ecd8", "#faf4e4");
  items.forEach(function (it, i) {
    const x = 30 + i * (w + 10);
    const t = typeof it === "string" ? [it, ""] : it;
    s += '<g data-seq="' + i + "/" + n + '" data-rise="8" data-ms="560"><rect x="' + x + '" y="52" width="' + w + '" height="124" rx="12" fill="#fbfbf4" stroke="' + INK + '" stroke-width="2"/><rect x="' + x + '" y="52" width="' + w + '" height="30" rx="12" fill="' + colors[i % colors.length] + '"/><text class="svgt" x="' + (x + w / 2) + '" y="73" text-anchor="middle" style="font-size:13px;fill:#fff">' + t[0].replace("|", " ") + "</text>";
    String(t[1]).split("|").forEach(function (ln, k) { s += '<text class="svgt" x="' + (x + w / 2) + '" y="' + (108 + k * 22) + '" text-anchor="middle" style="font-size:13px">' + ln + "</text>"; });
    s += "</g>";
  });
  return s + kCap(cap);
}

// Bars that grow: rows of [label, value, colour]; max sets the full width.
function tpBars(cap, rows, max, unit) {
  let s = tpBg(cap, "#f3ecd8", "#faf4e4");
  rows.forEach(function (r, i) {
    const y = 50 + i * 38, w = Math.max(6, r[1] / max * 110);
    s += '<text class="svgt" x="14" y="' + (y + 19) + '" style="font-size:10px">' + r[0] + '</text><g data-seq="' + i + "/" + rows.length + '" data-rise="0" data-ms="700" data-grow="0.05" data-bx="190" data-by="' + (y + 12) + '"><rect x="190" y="' + y + '" width="' + w + '" height="24" rx="6" fill="' + (r[2] || "#17856b") + '" stroke="' + INK + '" stroke-width="2"/></g><text class="svgt" x="' + (196 + w) + '" y="' + (y + 18) + '" style="font-size:13px">' + r[1] + (unit || "") + "</text>";
  });
  return s + kCap(cap);
}

// A dated strip: from/to are years (negative = BCE); bands [label, start, end, colour]; marks [label, year].
function tpStrip(cap, from, to, bands, marks) {
  const xOf = function (y) { return 30 + (y - from) / (to - from) * 340; };
  let s = tpBg(cap, "#f5ecd5", "#faf4e2");
  bands.forEach(function (b, i) {
    const y = 50 + i * 36;
    s += '<g data-seq="' + i + "/" + bands.length + '" data-rise="8" data-ms="650"><rect x="' + xOf(b[1]) + '" y="' + y + '" width="' + Math.max(8, xOf(b[2]) - xOf(b[1])) + '" height="26" rx="7" fill="' + b[3] + '" stroke="' + INK + '" stroke-width="2"/><text class="svgt" x="' + (xOf(b[2]) - xOf(b[1]) < 70 ? (xOf(b[1]) < 110 ? xOf(b[2]) + 6 : xOf(b[1]) - 6) : xOf(b[1]) + 8) + '" y="' + (y + 18) + '" text-anchor="' + (xOf(b[2]) - xOf(b[1]) < 70 ? (xOf(b[1]) < 110 ? "start" : "end") : "start") + '" style="font-size:12px;fill:' + (xOf(b[2]) - xOf(b[1]) < 70 ? INK : "#fff") + '">' + b[0] + "</text></g>";
  });
  s += '<path d="M30 190H370" stroke="' + INK + '" stroke-width="2"/>';
  const groups = [];
  (marks || []).slice().sort(function (a, b) { return xOf(a[1]) - xOf(b[1]); }).forEach(function (m) {
    s += '<path d="M' + xOf(m[1]) + ' 184v12" stroke="' + INK + '" stroke-width="2"/>';
    const g = groups[groups.length - 1];
    if (g && xOf(m[1]) - g.xs[g.xs.length - 1] < 40) { g.xs.push(xOf(m[1])); g.t.push(m[0]); } else groups.push({ xs: [xOf(m[1])], t: [m[0]] });
  });
  groups.forEach(function (g) { s += '<text class="svgt" x="' + (g.xs.reduce(function (a, b) { return a + b; }, 0) / g.xs.length) + '" y="207" text-anchor="middle" style="font-size:10px">' + g.t.join("/") + "</text>"; });
  return s + kCap(cap);
}

// A few people with a pill label; used for daily life and society scenes.
function tpPeople(cap, label, n, items) {
  let s = tpBg(cap, "#f6e8c0", "#fbf2d8") + '<rect x="0" y="150" width="400" height="60" fill="#d9bd84"/>';
  const trims = ["#2f5fd0", "#c8432f", "#4f9a3a", "#8a4a9e", "#f0b429", "#17856b"];
  for (let i = 0; i < n; i++) {
    s += '<g data-seq="' + i + "/" + n + '" data-rise="8" data-ms="560">' + kFigure(80 + i * (240 / Math.max(1, n - 1 || 1)), 196, 0.8, { robe: "#f2ead6", trim: trims[i % 6], item: items && items[i] || null, dir: i % 2 ? -1 : 1 }) + "</g>";
  }
  return s + pill(200, 66, label, 14) + kCap(cap);
}

// A cause chain with an optional highlighted last step.
function tpChain(steps) { return chainSVG(steps); }
