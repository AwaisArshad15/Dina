// Inca: crops, animals, roads, causes and stonework as distinct scenes.

function llamaShape(x, y, s, col, flip) {
  return '<g transform="translate(' + (flip ? x + 60 * s : x) + "," + y + ") scale(" + (flip ? -s : s) + "," + s + ')"><path d="M6 40C6 28 18 24 32 24C40 24 44 22 46 14L44 4L50 2L52 14C56 16 56 22 52 26L50 40L50 56L45 56L44 42C36 44 26 44 20 42L18 56L13 56L12 42C8 42 6 42 6 40Z" fill="' + col + '" stroke="#1d2b3a" stroke-width="1.6" stroke-linejoin="round"/><circle cx="50" cy="12" r="1.5" fill="#1d2b3a"/></g>';
}
function incaBack(cap, top, bot) {
  const m = kid();
  return kScene(cap, top || "#a9d6ee", bot || "#f6ecc6") + kDefs(kGrad(m, [[0, "#9fb1c6"], [1, "#6f869e"]])) + '<path d="M0 120L50 70L96 104L150 54L210 110L270 62L340 112L400 84V150H0Z" fill="url(#' + m + ')" stroke="#1d2b3a" stroke-width="1.6" stroke-linejoin="round"/>';
}

function cropsSVG(cap) {
  const ink = "#1d2b3a";
  let o = incaBack(cap) + '<path d="M0 126H400V210H0Z" fill="#8f7a52"/><path d="M0 126H400" stroke="' + ink + '" stroke-width="2"/><path d="M0 150H400M0 176H400" stroke="' + ink + '" stroke-width="1.6" opacity=".5"/>';
  const crops = [["Maize", 56, "#e0b030"], ["Quinoa", 156, "#c24a4a"], ["Tomatoes", 256, "#d8402f"], ["Peanuts", 350, "#b78a52"]];
  crops.forEach(function (c, i) {
    const y = 126 + (i % 2) * 26;
    o += '<path d="M' + (c[1] - 30) + " " + (y + 24) + 'H' + (c[1] + 30) + '" stroke="#5c8f3a" stroke-width="10" stroke-linecap="round"/>';
    for (let k = -2; k <= 2; k++) {
      const x = c[1] + k * 12;
      if (i === 0) o += '<path d="M' + x + " " + (y + 22) + 'V' + (y - 4) + '" stroke="#4f9a3a" stroke-width="2.4"/><ellipse cx="' + x + '" cy="' + (y + 6) + '" rx="3.4" ry="7" fill="' + c[2] + '" stroke="' + ink + '" stroke-width="1"/>';
      else if (i === 1) o += '<path d="M' + x + " " + (y + 22) + 'V' + (y + 2) + '" stroke="#4f9a3a" stroke-width="2"/><circle cx="' + x + '" cy="' + y + '" r="5" fill="' + c[2] + '" stroke="' + ink + '" stroke-width="1"/>';
      else if (i === 2) o += '<path d="M' + x + " " + (y + 22) + 'V' + (y + 6) + '" stroke="#4f9a3a" stroke-width="2"/><circle cx="' + x + '" cy="' + (y + 4) + '" r="5.5" fill="' + c[2] + '" stroke="' + ink + '" stroke-width="1"/>';
      else o += '<path d="M' + x + " " + (y + 22) + 'V' + (y + 8) + '" stroke="#4f9a3a" stroke-width="2"/><ellipse cx="' + x + '" cy="' + (y + 20) + '" rx="5" ry="3" fill="' + c[2] + '" stroke="' + ink + '" stroke-width="1"/>';
    }
    o += pill(c[1], y - 16 + (i % 2 ? 0 : 0), c[0], 12);
  });
  return o + kCap(cap);
}

function animalsSVG(cap) {
  const ink = "#1d2b3a";
  let o = incaBack(cap) + '<path d="M0 130H400V210H0Z" fill="#a8c486"/><path d="M0 130H400" stroke="' + ink + '" stroke-width="2"/>' +
    llamaShape(30, 88, 1.3, "#efe3cb") + llamaShape(150, 100, 1.0, "#c9a36a", true) +
    '<g transform="translate(250,150)"><ellipse cx="26" cy="16" rx="20" ry="12" fill="#b98a52" stroke="' + ink + '" stroke-width="1.8"/><circle cx="48" cy="12" r="8" fill="#b98a52" stroke="' + ink + '" stroke-width="1.8"/><circle cx="51" cy="9" r="1.4" fill="' + ink + '"/><circle cx="46" cy="5" r="3" fill="#b98a52" stroke="' + ink + '" stroke-width="1.2"/></g>' +
    '<g transform="translate(330,152)"><path d="M0 14Q24 -6 48 14Q24 34 0 14Z" fill="#7ab4d4" stroke="' + ink + '" stroke-width="1.8"/><path d="M48 14L62 4V24Z" fill="#7ab4d4" stroke="' + ink + '" stroke-width="1.8"/><circle cx="12" cy="11" r="2" fill="' + ink + '"/></g>' +
    pill(76, 174, "Llama", 12) + pill(190, 174, "Vicuna", 12) + pill(278, 196, "Guinea pig", 12) + pill(354, 196, "Fish", 12);
  return o + kCap(cap);
}

function roadRunnerSVG(cap) {
  const ink = "#1d2b3a";
  let o = incaBack(cap) + '<path d="M0 150Q80 130 160 150T400 138V210H0Z" fill="#a8c486"/>' +
    '<path d="M-10 176Q90 150 190 164T410 150" stroke="#8f7a52" stroke-width="16" fill="none"/><path d="M-10 176Q90 150 190 164T410 150" stroke="#cdb98a" stroke-width="10" fill="none" stroke-dasharray="14 6"/>' +
    '<rect x="258" y="120" width="40" height="24" fill="#d49a68" stroke="' + ink + '" stroke-width="1.8"/><path d="M252 120L278 102L304 120Z" fill="#d8b23a" stroke="' + ink + '" stroke-width="1.8"/><rect x="272" y="130" width="12" height="14" fill="#5a3a22"/>' +
    '<path d="M60 120Q110 132 150 120" stroke="#6b4a2f" stroke-width="3" fill="none"/><path d="M60 116V132M150 116V132M80 126V134M100 129V137M120 128V136M136 124V132" stroke="#6b4a2f" stroke-width="2"/>' +
    kFigure(70, 186, 0.5, { robe: "#c24a4a", trim: "#f0b429", pose: "hold", skin: "#9a6a42" }) + kFigure(200, 176, 0.5, { robe: "#c24a4a", trim: "#f0b429", pose: "hold", skin: "#9a6a42" }) + kFigure(340, 164, 0.5, { robe: "#c24a4a", trim: "#f0b429", pose: "hold", skin: "#9a6a42" }) +
    pill(105, 112, "Bridge", 12) + pill(278, 96, "Storehouse", 12) + pill(200, 200, "Runners along the road", 12);
  return o + kCap(cap);
}

function causesSVG(cap) {
  const ink = "#1d2b3a", cards = [["Civil war", "The empire was already weakened", "#c8761f"], ["Smallpox", "A deadly disease had spread", "#8a4a9e"], ["1532", "Spanish arrive", "#2f5fd0"]];
  let o = svgOpen(cap, "#f4f0e0");
  cards.forEach(function (c, i) {
    const x = 12 + i * 130;
    o += '<rect x="' + x + '" y="46" width="120" height="132" rx="12" fill="#fbfbf4" stroke="' + ink + '" stroke-width="2.4"/><rect x="' + x + '" y="46" width="120" height="40" rx="12" fill="' + c[2] + '" stroke="' + ink + '" stroke-width="2.4"/>' +
      txt(x + 60, 74, c[0], 20, "middle", ";fill:#fbfbf4") + txt(x + 60, 118, c[1].split(" ").slice(0, 3).join(" "), 13, "middle") + txt(x + 60, 136, c[1].split(" ").slice(3).join(" "), 13, "middle");
    if (i === 0) o += '<path d="M40 152L58 168M58 152L40 168M70 152L88 168M88 152L70 168" stroke="#8a2a2a" stroke-width="3" stroke-linecap="round"/>';
    if (i === 1) o += [48, 66, 84, 102, 120].map(function (px) { return '<circle cx="' + (px + 130 - 28) + '" cy="160" r="5" fill="#c24a4a" stroke="' + ink + '" stroke-width="1.2"/>'; }).join("");
    if (i === 2) o += '<path d="M290 168H370M360 160L372 168L360 176" stroke="' + ink + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
  });
  return o + svgTitle(cap);
}

function stonesSVG(cap) {
  const ink = "#1d2b3a", base = kid();
  let o = '<svg viewBox="0 0 400 210" role="img" aria-label="' + esc(cap) + '"><defs>' + kGrad(base, [[0, "#b7b0a2"], [1, "#8c8576"]]) + '</defs><rect width="400" height="210" rx="8" fill="url(#' + base + ')"/>';
  const rows = [[0, 44, [70, 96, 62, 88, 84]], [44, 44, [90, 64, 100, 70, 76]], [88, 40, [58, 104, 72, 80, 86]], [128, 44, [96, 74, 66, 98, 66]], [172, 40, [68, 86, 94, 62, 90]]];
  rows.forEach(function (r, ri) {
    let x = ri % 2 ? -28 : -8;
    r[2].forEach(function (w, k) {
      const sh = 150 + ((ri * 5 + k * 9) % 5) * 12;
      o += '<path d="M' + x + " " + (r[0] + 2) + "L" + (x + w - 4) + " " + (r[0] + 1) + "L" + (x + w) + " " + (r[0] + r[1] - 3) + "L" + (x + 2) + " " + (r[0] + r[1]) + 'Z" fill="rgb(' + sh + "," + (sh - 6) + "," + (sh - 18) + ')" stroke="' + ink + '" stroke-width="2" stroke-linejoin="round"/><path d="M' + (x + 8) + " " + (r[0] + 8) + "L" + (x + w - 12) + " " + (r[0] + 7) + '" stroke="#fbfbf4" stroke-width="2" opacity=".35"/>';
      x += w;
    });
  });
  o += pill(200, 24, cap, 14) + '<rect x="206" y="150" width="184" height="34" rx="17" fill="#fbfbf4" stroke="' + ink + '" stroke-width="2"/><text class="svgt" x="298" y="172" text-anchor="middle" style="font-size:13px">No mortar between stones</text>';
  return o + "</svg>";
}
