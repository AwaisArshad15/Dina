// Early humans scenes and the shared step-chain picture.

function chainSVG(rows) {
  rows = rows || ["The Nile floods in summer", "The flood leaves black silt", "The silt helps crops grow", "People settle beside the river"];
  const cols = ["#17856b", "#2f5fd0", "#c8761f", "#8a4a9e"], n = rows.length, gap = n > 3 ? 8 : 14, h = (198 - gap * (n - 1)) / n, bg = kid();
  let o = '<svg viewBox="0 0 400 210" role="img" aria-label="' + esc(rows.join(", then ")) + '"><defs>' + kGrad(bg, [[0, "#f4f8ef"], [1, "#e8efde"]]) + '</defs><rect width="400" height="210" rx="8" fill="url(#' + bg + ')"/>';
  rows.forEach(function (r, i) {
    const y = 6 + i * (h + gap), c = cols[i % 4], fs = Math.max(13, Math.min(17, Math.floor(262 / (r.length * 0.5))));
    o += '<g data-at="' + esc(r.split(" ").slice(0, 3).join(" ").toLowerCase()) + '" data-seq="' + i + "/" + n + '" data-rise="16" data-ms="900"><rect x="44" y="' + (y + 3) + '" width="320" height="' + h + '" rx="12" fill="#1d2b3a" opacity=".16"/><rect x="44" y="' + y + '" width="320" height="' + h + '" rx="12" fill="#fbfbf4" stroke="#1d2b3a" stroke-width="2"/>' +
      '<rect x="44" y="' + y + '" width="10" height="' + h + '" rx="5" fill="' + c + '"/><circle cx="30" cy="' + (y + h / 2) + '" r="14" fill="' + c + '" stroke="#1d2b3a" stroke-width="2"/><text class="svgt" x="30" y="' + (y + h / 2 + 6) + '" text-anchor="middle" style="font-size:17px;fill:#fbfbf4">' + (i + 1) + "</text>" +
      '<text class="svgt" x="208" y="' + (y + h / 2 + 6) + '" text-anchor="middle" style="font-size:' + fs + 'px">' + esc(r) + "</text>";
    if (i < n - 1) o += '<path d="M204 ' + (y + h + 1) + "V" + (y + h + gap - 1) + '" stroke="' + c + '" stroke-width="4" stroke-linecap="round"/><path d="M197 ' + (y + h + gap - 7) + "L204 " + (y + h + gap) + "L211 " + (y + h + gap - 7) + '" stroke="' + c + '" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    o += "</g>";
  });
  return o + "</svg>";
}

function deerShape(x, y, s, flip) {
  return '<g transform="translate(' + (flip < 0 ? x + 70 * s : x) + "," + y + ") scale(" + s * (flip || 1) + "," + s + ')"><path d="M6 36C6 24 22 18 40 20C52 20 58 22 64 16L66 4L70 14L74 2L76 16C80 20 78 28 70 28C62 30 58 32 56 40L56 58L51 58L50 42C42 44 28 44 22 42L20 58L15 58L14 40C10 40 6 40 6 36Z" fill="#a8763e" stroke="#1d2b3a" stroke-width="1.6" stroke-linejoin="round"/><path d="M14 38C28 42 44 42 54 38" stroke="#e8c48a" stroke-width="5" fill="none" opacity=".8"/><circle cx="68" cy="14" r="1.6" fill="#1d2b3a"/></g>';
}

function humansTimeSVG() {
  const cap = "Three moments in time";
  const bg = kid();
  let o = kScene(cap, "#cfe3f1", "#f4ead0") + kDefs(kGrad(bg, [[0, "#d8b982"], [1, "#b9955a"]]));
  let cardN = 0;
  const card = function (x, label, scene) {
    return '<g data-seq="' + (cardN++) + '/3" data-rise="18" data-ms="1000"><rect x="' + x + '" y="42" width="120" height="132" rx="12" fill="#fbfbf4" stroke="#1d2b3a" stroke-width="2.2"/><clipPath id="hc' + x + '"><rect x="' + (x + 5) + '" y="47" width="110" height="78" rx="8"/></clipPath><g clip-path="url(#hc' + x + ')">' + scene + '</g><text class="svgt" x="' + (x + 60) + '" y="142" text-anchor="middle" style="font-size:12px">' + label[0] + '</text><text class="svgt" x="' + (x + 60) + '" y="158" text-anchor="middle" style="font-size:12px">' + label[1] + "</text></g>";
  };
  const s1 = '<rect x="' + 15 + '" y="47" width="110" height="78" fill="#f1c88a"/><path d="M15 112Q70 100 125 112V125H15Z" fill="#c9a46b"/>' + kTree(30, 112, 0.7, "olive") + kFlame(70, 112, 0.9) + kFigure(46, 118, 0.55, { robe: "#a8763e", trim: "#6b4a2f", skin: "#8a5a3a", hair: "#1d1d22" }) + kFigure(98, 118, 0.5, { robe: "#a8763e", trim: "#6b4a2f", skin: "#8a5a3a", dir: -1 });
  const s2 = '<rect x="145" y="47" width="110" height="78" fill="#6b5a4a"/><path d="M145 110Q200 98 255 110V125H145Z" fill="#4a3d32"/>' + horseShape(160, 62, 0.5, "#b9531f") + horseShape(200, 70, 0.4, "#2a211c", -1) + kFlame(170, 118, 0.6) + kFigure(222, 122, 0.5, { robe: "#a8763e", trim: "#6b4a2f", item: "torch" });
  const s3 = '<rect x="275" y="47" width="110" height="78" fill="#bfe0f4"/><path d="M275 108H385V125H275Z" fill="#8fbf6a"/><rect x="310" y="68" width="48" height="40" fill="#d49a68" stroke="#1d2b3a" stroke-width="1.6"/><path d="M304 68L334 50L364 68Z" fill="#b5553a" stroke="#1d2b3a" stroke-width="1.6"/><rect x="328" y="86" width="12" height="22" fill="#5a3a22"/>' + kFigure(296, 122, 0.5, { robe: "#2f5fd0", trim: "#f2ead6" });
  o += card(10, ["300,000 years ago", "Homo sapiens"], s1) + card(140, ["17,000 years ago", "Lascaux"], s2) + card(270, ["", "Today"], s3);
  o += '<path d="M24 188H376" stroke="#1d2b3a" stroke-width="3" stroke-linecap="round"/><path d="M366 181L378 188L366 195" stroke="#1d2b3a" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' + [70, 200, 330].map(function (x) { return '<circle cx="' + x + '" cy="188" r="6" fill="#f0b429" stroke="#1d2b3a" stroke-width="2"/>'; }).join("") + '<text class="svgt" x="42" y="206" style="font-size:11px">far back</text><text class="svgt" x="372" y="206" text-anchor="end" style="font-size:11px">now</text>';
  return o + kCap(cap);
}

function gapSVG(cap) {
  const gg = kid();
  let o = kScene(cap, "#f0d9b0", "#fbf1d8") + kDefs(kGrad(gg, [[0, "#c9a46b"], [1, "#9a7440"]])) + kSun(350, 50, 12) +
    '<path d="M0 150H400V210H0Z" fill="url(#' + gg + ')"/><path d="M0 150H400" stroke="#1d2b3a" stroke-width="1.6"/><path d="M0 172H400M0 190H400" stroke="#6b4a2a" stroke-width="1" opacity=".4"/>' +
    '<g fill="#2a211c" opacity="0.92" transform="translate(16,52) scale(1.5)"><path d="M6 44C18 40 32 34 44 30C52 26 56 16 66 14C74 12 84 14 90 18C95 20 98 24 96 28L88 28C86 31 84 32 80 32L76 36L78 46L74 58L66 58L68 48L62 40C56 42 52 44 50 46L52 58L44 58L40 46L32 44L26 50L6 46Z"/></g>' +
    '<g data-delay="1100"><path d="M164 118H320" stroke="#1d2b3a" stroke-width="3" stroke-dasharray="8 7" stroke-linecap="round"/><path d="M310 111L322 118L310 125" stroke="#1d2b3a" stroke-width="3" fill="none" stroke-linecap="round"/></g>' +
    pill(244, 104, "over 65 million years", 13) + kFigure(356, 150, 0.7, { robe: "#a8763e", trim: "#6b4a2f", item: "spear", walk: 40, walkMs: 2800, walkDelay: 900 }) +
    pill(80, 176, "Non-bird dinosaurs", 12) + pill(356, 176, "Humans", 12) + pill(220, 198, "Not to scale", 11);
  return o + kCap(cap);
}

function huntGatherSVG(mode, cap) {
  const bg = kid();
  let o = kScene(cap, "#a9d6ee", "#f6ecc6") + kDefs(kGrad(bg, [[0, "#b9c97a"], [1, "#86a85a"]])) + kSun(344, 48, 13) + kCloud(120, 46, 1, 0.75) + kHills(100, 5, 0.8, "#a8c486") + '<path d="M0 118H400V210H0Z" fill="url(#' + bg + ')"/>' +
    kTree(30, 120, 0.9) + kTree(372, 124, 0.9);
  if (mode !== "gather") {
    o += deerShape(210, 108, 0.7, -1) + kFigure(70, 172, 0.62, { robe: "#a8763e", trim: "#6b4a2f", item: "spear", skin: "#8a5a3a", walk: 64, walkMs: 3400 }) + kFigure(112, 168, 0.56, { robe: "#8a6a3a", trim: "#6b4a2f", item: "spear", skin: "#9a6a42", walk: 56, walkMs: 3200, walkDelay: 450 }) +
      '<path d="M130 110L196 116" stroke="#c8432f" stroke-width="2.4" stroke-dasharray="4 5" opacity=".0"/>' + pill(130, 192, "Hunt animals", 12);
  }
  if (mode !== "hunt") {
    const bx = mode === "gather" ? 150 : 270;
    o += '<g><ellipse cx="' + (bx + 40) + '" cy="150" rx="34" ry="22" fill="#4d8a4a" stroke="#1d2b3a" stroke-width="1.8"/>' + [[-16, -4], [0, -10], [14, -2], [-6, 8], [20, 10], [-22, 8]].map(function (d) { return '<circle cx="' + (bx + 40 + d[0]) + '" cy="' + (150 + d[1]) + '" r="3.6" fill="#8a2a5a" stroke="#1d2b3a" stroke-width="0.8"/>'; }).join("") + "</g>" +
      kFigure(bx + 8, 190, 0.6, { robe: "#a8763e", trim: "#6b4a2f", item: "basket", pose: "hold", skin: "#8a5a3a", walk: 44, walkMs: 3000 }) + kFigure(bx + 84, 192, 0.56, { robe: "#8a6a3a", trim: "#6b4a2f", item: "basket", pose: "hold", dir: -1, skin: "#9a6a42", walk: 40, walkMs: 3000, walkDelay: 450 }) + pill(Math.min(bx + 44, 290), 197, "Gather berries, nuts", 12);
  }
  return o + kCap(cap);
}

function shelterSVG(cap) {
  const rg = kid();
  let o = kScene(cap, "#bfe0f4", "#f6ecc6") + kDefs(kGrad(rg, [[0, "#9a8a78"], [1, "#6b5d4e"]])) + kSun(360, 42, 11) +
    '<path d="M0 48L40 34L120 40L196 30V210H0Z" fill="url(#' + rg + ')" stroke="#1d2b3a" stroke-width="2"/><path d="M40 168V112Q40 70 98 70Q156 70 156 112V168Z" fill="#2a211c" stroke="#1d2b3a" stroke-width="2"/><path d="M52 168V114Q52 82 98 82Q144 82 144 114V168Z" fill="#46382b"/>' + kFlame(98, 168, 1.1) + '<g class="kglow"><circle cx="98" cy="150" r="30" fill="#ffb347" opacity=".25"/></g>' + kFigure(66, 176, 0.46, { robe: "#a8763e", trim: "#6b4a2f" }) +
    '<path d="M196 150H400V210H196Z" fill="#86a85a"/><path d="M196 150Q300 140 400 150" stroke="#1d2b3a" stroke-width="1.4" fill="none"/>' + kTree(220, 160, 1) + kTree(386, 160, 0.9) +
    '<path d="M268 168L310 104L352 168Z" fill="#b98a52" stroke="#1d2b3a" stroke-width="2" stroke-linejoin="round"/><path d="M310 104L352 168H322Z" fill="#8f6a3c" opacity=".6"/><path d="M296 168L310 134L324 168Z" fill="#2a211c"/><path d="M290 130Q310 124 330 130M282 146Q310 140 338 146" stroke="#6b4a2a" stroke-width="1.4" fill="none" opacity=".6"/>' + kFlame(250, 176, 0.8) + kFigure(366, 188, 0.46, { robe: "#8a6a3a", trim: "#6b4a2f", dir: -1 }) +
    pill(100, 200, "Caves, some of the time", 11) + pill(300, 200, "Others sheltered elsewhere", 11);
  return o + kCap(cap);
}

function toolsSVG(cap) {
  const bg = kid();
  let o = kScene(cap, "#e9dcc0", "#d9c79c") + kDefs(kGrad(bg, [[0, "#c9b27a"], [1, "#a8935a"]])) + '<path d="M0 142H400V210H0Z" fill="url(#' + bg + ')"/><path d="M0 142H400" stroke="#1d2b3a" stroke-width="1.5"/>' +
    kFigure(46, 190, 0.7, { robe: "#a8763e", trim: "#6b4a2f", pose: "hold", skin: "#8a5a3a" }) + '<g transform="translate(76,150)"><path d="M0 0L14 -6L20 6L6 12Z" fill="#8a909a" stroke="#1d2b3a" stroke-width="1.4"/></g>' +
    [[100, 162], [114, 170], [92, 176], [126, 160]].map(function (f, k) { return '<g data-rise="-18" data-delay="' + (1500 + k * 420) + '" data-ms="650"><path d="M' + f[0] + " " + f[1] + "l6 -3l3 5l-6 3Z" + '" fill="#a8aeb6" stroke="#1d2b3a" stroke-width="1"/></g>'; }).join("") +
    '<g transform="translate(160,66)"><path d="M30 0C60 6 74 36 66 64C58 84 30 92 14 76C-4 56 4 12 30 0Z" fill="#9aa0a6" stroke="#1d2b3a" stroke-width="2.2"/><path d="M30 0C14 20 14 52 24 84M30 0C50 20 56 48 52 82" stroke="#6f757b" stroke-width="1.6" fill="none"/><path d="M18 20L40 26M16 44L44 50" stroke="#c4c9ce" stroke-width="2.4"/></g>' +
    '<g transform="translate(262,60)"><path d="M18 0L36 52L18 64L0 52Z" fill="#9aa0a6" stroke="#1d2b3a" stroke-width="2.2"/><path d="M18 2V60" stroke="#6f757b" stroke-width="1.6"/></g>' +
    pill(205, 190, "Hand axe: skin animals, strip branches", 11) + pill(280, 134, "Another flint tool", 11);
  return o + kCap(cap);
}

function wonderSVG(cap, scaffold) {
  let o = caveSVG("wall", cap).replace(/<\/svg>$/, "");
  if (scaffold === true) o += '<g transform="translate(330,0)"><path d="M0 188V92M50 188V92M0 134H50M0 100H50" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/><path d="M-6 100H56" stroke="#6b4a2a" stroke-width="7"/>' + kFigure(26, 100, 0.55, { robe: "#a8763e", trim: "#6b4a2f", pose: "up", item: "torch" }) + "</g>";
  else if (scaffold === false) o += kFigure(344, 190, 0.6, { robe: "#a8763e", trim: "#6b4a2f", pose: "up" }) + '<text class="svgt" x="344" y="86" text-anchor="middle" style="font-size:44px;fill:#fbfbf4;stroke:#1d2b3a;stroke-width:1.6;paint-order:stroke">?</text>';
  else o += '<g><ellipse cx="338" cy="84" rx="30" ry="22" fill="#fbfbf4" stroke="#1d2b3a" stroke-width="2"/><circle cx="318" cy="112" r="5" fill="#fbfbf4" stroke="#1d2b3a" stroke-width="1.6"/><circle cx="310" cy="124" r="3" fill="#fbfbf4" stroke="#1d2b3a" stroke-width="1.4"/><text class="svgt" x="338" y="96" text-anchor="middle" style="font-size:30px">?</text></g>';
  return o + "</svg>";
}
