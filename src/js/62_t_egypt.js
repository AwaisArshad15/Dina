// Social studies stop: Ancient Egypt. Level 1, "Why here?".
// Pictures are simple sketches drawn in code. They are labelled as sketches, not exact maps.

function nileMapSVG(towns) {
  let houses = "";
  if (towns) {
    [[196, 152], [196, 206], [234, 128], [234, 180]].forEach(function (p) {
      houses += '<g transform="translate(' + p[0] + "," + p[1] + ')"><rect x="-9" y="-6" width="18" height="13" fill="#e8dcc4" stroke="#1d2b3a" stroke-width="2"/>' +
        '<path d="M-12 -6L0 -16L12 -6Z" fill="#b5553a" stroke="#1d2b3a" stroke-width="2" stroke-linejoin="round"/></g>';
    });
  }
  return '<svg viewBox="0 0 400 230" role="img" aria-label="A simple sketch of Egypt. Desert on both sides, and the River Nile flowing north through a green valley to the Mediterranean Sea.">' +
    '<rect x="0" y="0" width="400" height="230" rx="8" fill="#efe0b4"/>' +
    '<rect x="0" y="0" width="400" height="36" rx="8" fill="#8ec9e8"/><rect x="0" y="20" width="400" height="16" fill="#8ec9e8"/>' +
    '<text class="svgt" x="20" y="26" style="font-size:16px">Mediterranean Sea</text>' +
    '<path d="M215 112L135 36H295Z" fill="#8fbf6a" stroke="#1d2b3a" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M215 112L165 36M215 112V36M215 112L265 36" stroke="#5fb3e6" stroke-width="4" fill="none"/>' +
    '<rect x="185" y="112" width="60" height="118" fill="#8fbf6a" stroke="#1d2b3a" stroke-width="2"/>' +
    '<path d="M215 230V112" stroke="#5fb3e6" stroke-width="9"/>' +
    '<path d="M215 158L207 174H223Z" fill="#1d2b3a"/><path d="M215 204L207 220H223Z" fill="#1d2b3a"/>' +
    houses +
    '<path d="M148 108L158 92L168 108Z" fill="#e8c26a" stroke="#1d2b3a" stroke-width="2" stroke-linejoin="round"/>' +
    '<text class="svgt" x="142" y="106" text-anchor="end" style="font-size:16px">Giza</text>' +
    '<text class="svgt" x="274" y="86" style="font-size:16px">Delta</text>' +
    '<text class="svgt" x="256" y="190" style="font-size:16px">River Nile</text>' +
    '<text class="svgt" x="22" y="160" style="font-size:18px;fill:#8a6a3a">Desert</text>' +
    '<text class="svgt" x="324" y="160" style="font-size:18px;fill:#8a6a3a">Desert</text>' +
    '<path d="M376 82V54M369 62L376 52L383 62" stroke="#1d2b3a" stroke-width="3" fill="none"/><text class="svgt" x="376" y="102" text-anchor="middle" style="font-size:16px">N</text>' +
    '<text x="12" y="62" style="font:600 12px var(--font-body);fill:#4a5a6a">Simple sketch,</text><text x="12" y="77" style="font:600 12px var(--font-body);fill:#4a5a6a">not an exact map</text></svg>';
}

// One year at the river, drawn from a few numbers so it can be animated or shown still.
// p: { L: water level (top of the water, 116 high flood to 168 low), s: silt thickness, c: crop height 0..1, label, cap }
function floodSVG(p) {
  const FY = 130;
  let crops = "";
  if (p.c > 0) {
    [100, 116, 132, 148, 252, 268, 284, 300].forEach(function (x) {
      const h = Math.round(30 * p.c);
      crops += '<path d="M' + x + " " + (FY - p.s) + "V" + (FY - p.s - h) + '" stroke="#4f9a3a" stroke-width="3" stroke-linecap="round"/>' +
        '<ellipse cx="' + x + '" cy="' + (FY - p.s - h) + '" rx="' + Math.round(5 * p.c + 1) + '" ry="' + Math.round(8 * p.c + 1) + '" fill="#d8b23a" stroke="#1d2b3a" stroke-width="1.5"/>';
    });
  }
  const houseAt = function (x, y) {
    return '<g transform="translate(' + x + "," + y + ')"><rect x="-10" y="-13" width="20" height="13" fill="#e8dcc4" stroke="#1d2b3a" stroke-width="2"/><path d="M-13 -13L0 -24L13 -13Z" fill="#b5553a" stroke="#1d2b3a" stroke-width="2" stroke-linejoin="round"/></g>';
  };
  const houses = p.houses ? houseAt(76, 128) + houseAt(356, 126) + houseAt(330, 129) : "";
  const over = p.L < 118 && p.houses
    ? '<rect x="0" y="' + p.L + '" width="400" height="' + (210 - p.L) + '" fill="#5fb3e6" opacity=".9"/>'
    : p.L < FY ? '<rect x="90" y="' + p.L + '" width="220" height="' + (FY - p.L) + '" fill="#5fb3e6" opacity=".9"/>' : "";
  const silt = p.s > 0
    ? '<rect x="90" y="' + (FY - p.s) + '" width="70" height="' + p.s + '" fill="#2b211c"/><rect x="240" y="' + (FY - p.s) + '" width="70" height="' + p.s + '" fill="#2b211c"/>'
    : "";
  const lab = p.label
    ? '<text class="svgt" x="125" y="168" text-anchor="middle" style="font-size:16px;fill:#fbfbf4">Black silt</text>' +
      '<path d="M125 150V' + (FY - p.s + 4) + '" stroke="#fbfbf4" stroke-width="2.5"/><path d="M119 ' + (FY - p.s + 10) + "L125 " + (FY - p.s + 4) + "L131 " + (FY - p.s + 10) + '" stroke="#fbfbf4" stroke-width="2.5" fill="none"/>'
    : "";
  return '<svg viewBox="0 0 400 210" role="img" aria-label="' + esc(p.cap) + '">' +
    '<rect x="0" y="0" width="400" height="210" rx="8" fill="#eaf4f8"/>' +
    '<circle cx="364" cy="74" r="16" fill="#f0b429" stroke="#1d2b3a" stroke-width="2.5"/>' +
    '<path d="M0 118L96 130V210H0Z" fill="#e0b878"/><path d="M400 118L304 130V210H400Z" fill="#e0b878"/>' +
    '<path d="M14 124L36 92L58 124Z" fill="#e8c26a" stroke="#1d2b3a" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<rect x="90" y="' + FY + '" width="70" height="80" fill="#9c7a52"/><rect x="240" y="' + FY + '" width="70" height="80" fill="#9c7a52"/>' +
    '<rect x="160" y="170" width="80" height="40" fill="#c9b08a"/>' +
    '<rect x="160" y="' + p.L + '" width="80" height="' + (210 - p.L) + '" fill="#5fb3e6"/>' +
    houses + over + silt + crops + lab +
    '<text class="svgt" x="46" y="190" text-anchor="middle" style="font-size:15px;fill:#6b4e1f">Desert</text>' +
    '<text class="svgt" x="354" y="190" text-anchor="middle" style="font-size:15px;fill:#6b4e1f">Desert</text>' +
    '<text class="svgt" x="200" y="200" text-anchor="middle" style="font-size:15px">Nile</text>' +
    '<text class="svgt" x="200" y="24" text-anchor="middle" style="font-size:18px">' + esc(p.cap) + "</text></svg>";
}

function floodDraw(el) {
  const FINAL = { L: 168, s: 8, c: 1, cap: "4. Farmers plant. The crops grow" };
  function frame(t) {
    function ease(k) { return k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; }
    if (t < 3) return { L: 168 - 52 * ease(t / 3), s: 0, c: 0, cap: "1. Summer: the river rises" };
    if (t < 5) return { L: 116, s: 0, c: 0, cap: "2. The flood covers the fields" };
    if (t < 8) { const u = ease((t - 5) / 3); return { L: 116 + 52 * u, s: 8 * u, c: 0, cap: "3. The water goes down. Black silt stays" }; }
    if (t < 11) return { L: 168, s: 8, c: (t - 8) / 3, cap: FINAL.cap };
    return FINAL;
  }
  if (reduceMotion()) { el.innerHTML = floodSVG(FINAL); return function () {}; }
  let raf = 0, stopped = false, t0 = 0;
  el.innerHTML = floodSVG(frame(0));
  function step(ts) {
    if (stopped) return;
    if (!t0) t0 = ts;
    el.innerHTML = floodSVG(frame(((ts - t0) / 1000) % 12.5));
    raf = requestAnimationFrame(step);
  }
  raf = requestAnimationFrame(step);
  return function () { stopped = true; cancelAnimationFrame(raf); };
}

function twoLandsSVG() {
  const crops = [140, 156, 172, 228, 244, 260].map(function (x) {
    return '<path d="M' + x + ' 120V104" stroke="#4f9a3a" stroke-width="3" stroke-linecap="round"/><ellipse cx="' + x + '" cy="102" rx="4" ry="7" fill="#d8b23a" stroke="#1d2b3a" stroke-width="1.5"/>';
  }).join("");
  return '<svg viewBox="0 0 400 210" role="img" aria-label="A cross-section: red desert on both sides, a strip of black fertile land with crops, and the river in the middle. Tombs stand in the desert.">' +
    '<rect x="0" y="0" width="400" height="210" rx="8" fill="#eaf4f8"/>' +
    '<rect x="0" y="120" width="120" height="90" fill="#d9a066"/><rect x="280" y="120" width="120" height="90" fill="#d9a066"/>' +
    '<rect x="120" y="120" width="160" height="90" fill="#3a2f2a"/>' +
    '<rect x="186" y="140" width="28" height="70" fill="#5fb3e6"/>' +
    crops +
    '<path d="M316 120L338 82L360 120Z" fill="#e8c26a" stroke="#1d2b3a" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<text class="svgt" x="338" y="140" text-anchor="middle" style="font-size:14px;fill:#1d2b3a">tombs</text>' +
    '<text class="svgt" x="60" y="52" text-anchor="middle" style="font-size:17px;fill:#a3481f">Deshret</text><text class="svgt" x="60" y="72" text-anchor="middle" style="font-size:15px">the Red Land</text>' +
    '<text class="svgt" x="200" y="52" text-anchor="middle" style="font-size:17px;fill:#1d2b3a">Kemet</text><text class="svgt" x="200" y="72" text-anchor="middle" style="font-size:15px">the Black Land</text>' +
    '<text class="svgt" x="340" y="52" text-anchor="middle" style="font-size:17px;fill:#a3481f">Deshret</text><text class="svgt" x="340" y="72" text-anchor="middle" style="font-size:15px">the Red Land</text>' +
    '<text class="svgt" x="200" y="196" text-anchor="middle" style="font-size:14px;fill:#fbfbf4">Nile</text>' +
    '</svg>';
}

function chainSVG(rows) {
  rows = rows || ["The Nile floods in summer", "The flood leaves black silt", "The silt helps crops grow", "People settle beside the river"];
  let out = '<svg viewBox="0 0 400 210" role="img" aria-label="A chain: the Nile floods, the flood leaves silt, silt helps crops grow, people settle beside the river.">';
  rows.forEach(function (r, i) {
    const y = 6 + i * 52;
    out += '<rect x="60" y="' + y + '" width="280" height="38" rx="10" fill="#fbfbf4" stroke="#17856b" stroke-width="3"/>' +
      '<text class="svgt" x="200" y="' + (y + 26) + '" text-anchor="middle" style="font-size:17px">' + esc(r) + "</text>";
    if (i < rows.length - 1) out += '<path d="M200 ' + (y + 40) + "V" + (y + 50) + '" stroke="#1d2b3a" stroke-width="3"/><path d="M193 ' + (y + 44) + "L200 " + (y + 51) + "L207 " + (y + 44) + '" stroke="#1d2b3a" stroke-width="3" fill="none"/>';
  });
  return out + "</svg>";
}

function seasonsSVG(hi) {
  const ink = "#1d2b3a";
  const names = [["Akhet", "Flood"], ["Peret", "Growing"], ["Shemu", "Harvest"]];
  const bg = ["#cfe8f4", "#e3efd2", "#f3e7bd"];
  const art = [
    '<rect x="0" y="52" width="120" height="30" fill="#5fb3e6"/><path d="M0 62Q15 54 30 62T60 62T90 62T120 62M0 74Q15 66 30 74T60 74T90 74T120 74" fill="none" stroke="#fbfbf4" stroke-width="3"/><path d="M0 82H120V92H0Z" fill="#6b4e1f"/>',
    '<rect x="0" y="76" width="120" height="16" fill="#2b211c"/><path d="M60 76V50" stroke="#4f9a3a" stroke-width="4"/><path d="M60 62Q44 60 40 44Q56 44 60 62Z" fill="#6aa84f" stroke="' + ink + '" stroke-width="2"/><path d="M60 56Q76 54 80 38Q64 38 60 56Z" fill="#6aa84f" stroke="' + ink + '" stroke-width="2"/>',
    '<rect x="0" y="76" width="120" height="16" fill="#9c7a52"/>' + [26, 60, 94].map(function (x) {
      return '<path d="M' + x + ' 76V40" stroke="#b78a35" stroke-width="3"/><ellipse cx="' + x + '" cy="34" rx="6" ry="11" fill="#d8b23a" stroke="' + ink + '" stroke-width="2"/>';
    }).join("")
  ];
  let out = '<svg viewBox="0 0 400 210" role="img" aria-label="The three Egyptian seasons: Akhet, Peret and Shemu">';
  names.forEach(function (n, i) {
    const x = 10 + i * 130;
    const on = hi === i;
    const dim = hi >= 0 && !on ? ' opacity=".45"' : "";
    out += '<g transform="translate(' + x + ',14)"' + dim + '><rect x="0" y="0" width="120" height="150" rx="10" fill="' + bg[i] + '" stroke="' + (on ? "#f0b429" : ink) + '" stroke-width="' + (on ? 5 : 2.5) + '"/>' +
      '<svg x="0" y="14" width="120" height="100" viewBox="0 0 120 100">' + art[i] + "</svg>" +
      '<text class="svgt" x="60" y="124" text-anchor="middle" style="font-size:20px">' + n[0] + "</text>" +
      '<text class="svgt" x="60" y="143" text-anchor="middle" style="font-size:15px">' + n[1] + "</text></g>";
  });
  return out + '<text class="svgt" x="200" y="190" text-anchor="middle" style="font-size:15px">Three seasons. Each had four months of 30 days.</text>' +
    '<text class="svgt" x="200" y="206" text-anchor="middle" style="font-size:13px">Then five extra days finished the year.</text></svg>';
}

function nilometerSVG(frac, cap) {
  const ink = "#1d2b3a";
  const top = 36, bot = 190, h = bot - top;
  const wy = Math.round(bot - frac * h);
  const goodY = Math.round(bot - 0.6 * h);
  let blocks = "";
  for (let y = top; y < bot; y += 22) {
    blocks += '<rect x="120" y="' + y + '" width="50" height="22" fill="#d9c9a3" stroke="' + ink + '" stroke-width="2"/><rect x="230" y="' + y + '" width="50" height="22" fill="#d9c9a3" stroke="' + ink + '" stroke-width="2"/>';
  }
  let marks = "";
  for (let k = 1; k < 7; k++) {
    const my = Math.round(bot - k * h / 7);
    marks += '<path d="M170 ' + my + "H" + (k % 2 ? 186 : 194) + '" stroke="' + ink + '" stroke-width="2"/>';
  }
  return '<svg viewBox="0 0 400 210" role="img" aria-label="' + esc(cap) + '">' +
    '<rect x="0" y="0" width="400" height="210" rx="8" fill="#eaf4f8"/>' + blocks +
    '<rect x="170" y="' + wy + '" width="60" height="' + (bot - wy) + '" fill="#5fb3e6"/>' + marks +
    '<path d="M170 ' + goodY + 'H290" stroke="#f0b429" stroke-width="4" stroke-dasharray="8 5"/>' +
    '<text class="svgt" x="296" y="' + (goodY + 5) + '" style="font-size:15px">Good flood</text>' +
    '<text class="svgt" x="110" y="' + (wy + 5) + '" text-anchor="end" style="font-size:15px">Water now</text>' +
    '<path d="M114 ' + wy + 'H122" stroke="' + ink + '" stroke-width="3"/>' +
    '<text class="svgt" x="200" y="22" text-anchor="middle" style="font-size:18px">' + esc(cap) + "</text></svg>";
}

function personSVG(x, y, lean) {
  const ink = "#1d2b3a";
  return '<g transform="translate(' + x + "," + y + ') rotate(' + (lean || 0) + ')">' +
    '<path d="M-4 0V16M4 0V16" stroke="#8a5a36" stroke-width="3.5" stroke-linecap="round"/>' +
    '<path d="M-7 -12H7L9 2H-9Z" fill="#fbfbf4" stroke="' + ink + '" stroke-width="1.8" stroke-linejoin="round"/>' +
    '<rect x="-6" y="-22" width="12" height="11" rx="3" fill="#b8764a" stroke="' + ink + '" stroke-width="1.8"/>' +
    '<circle cx="0" cy="-29" r="6.5" fill="#b8764a" stroke="' + ink + '" stroke-width="1.8"/>' +
    '<path d="M-6.5 -31Q0 -40 6.5 -31Z" fill="#1d2b3a"/></g>';
}

function workersSVG(cap) {
  const ink = "#1d2b3a";
  return '<svg viewBox="0 0 400 210" role="img" aria-label="' + esc(cap) + '">' +
    '<rect width="400" height="210" rx="8" fill="#f6ecd0"/><circle cx="352" cy="38" r="16" fill="#f0b429" stroke="' + ink + '" stroke-width="2.5"/>' +
    '<path d="M0 170H400V210H0Z" fill="#e0b878"/>' +
    '<path d="M150 170L270 36L400 170Z" fill="#e8c26a" stroke="' + ink + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M270 36L330 170" stroke="' + ink + '" stroke-width="2" opacity=".35"/>' +
    '<path d="M20 170L170 140" stroke="#a2793f" stroke-width="6" stroke-linecap="round"/>' +
    '<rect x="62" y="130" width="46" height="26" fill="#c9a46b" stroke="' + ink + '" stroke-width="2.5" transform="rotate(-9 85 143)"/>' +
    '<path d="M110 150L134 146" stroke="' + ink + '" stroke-width="2.5"/>' +
    personSVG(48, 150, -9) + personSVG(130, 142, 8) + personSVG(152, 138, 8) + personSVG(176, 134, 8) +
    '<text class="svgt" x="200" y="196" text-anchor="middle" style="font-size:16px">' + esc(cap) + "</text></svg>";
}

function evidenceSVG() {
  const ink = "#1d2b3a";
  const card = function (x, title, art) {
    return '<g transform="translate(' + x + ',10)"><rect width="120" height="150" rx="10" fill="#fbfbf4" stroke="' + ink + '" stroke-width="2.5"/>' + art +
      '<text class="svgt" x="60" y="128" text-anchor="middle" style="font-size:14px">' + title[0] + '</text><text class="svgt" x="60" y="144" text-anchor="middle" style="font-size:14px">' + title[1] + "</text></g>";
  };
  const tomb = '<rect x="14" y="20" width="92" height="64" fill="#e0b878"/><rect x="34" y="34" width="52" height="50" fill="#9c7a52" stroke="' + ink + '" stroke-width="2"/><circle cx="48" cy="66" r="6" fill="#fbfbf4" stroke="' + ink + '" stroke-width="2"/><path d="M54 68Q70 56 80 70" fill="none" stroke="#fbfbf4" stroke-width="4" stroke-linecap="round"/>';
  const jars = '<path d="M30 40Q20 52 30 76H50Q60 52 50 40Z" fill="#c9774a" stroke="' + ink + '" stroke-width="2"/><rect x="34" y="32" width="12" height="8" fill="#c9774a" stroke="' + ink + '" stroke-width="2"/><path d="M68 44Q60 54 68 76H92Q100 54 92 44Z" fill="#c9774a" stroke="' + ink + '" stroke-width="2"/><ellipse cx="80" cy="44" rx="12" ry="4" fill="#9c5a34" stroke="' + ink + '" stroke-width="2"/><ellipse cx="60" cy="92" rx="24" ry="9" fill="#e8c26a" stroke="' + ink + '" stroke-width="2"/>';
  const meat = '<ellipse cx="60" cy="56" rx="28" ry="18" fill="#e8c9b0" stroke="' + ink + '" stroke-width="2"/><circle cx="84" cy="46" r="9" fill="#e8c9b0" stroke="' + ink + '" stroke-width="2"/><path d="M42 72V88M54 74V90M70 74V90M80 70V86" stroke="' + ink + '" stroke-width="3"/>';
  return '<svg viewBox="0 0 400 210" role="img" aria-label="Three finds from Giza: workers tombs, jars for bread and beer, and meat sent every day">' +
    card(8, ["Tombs beside", "the pyramids"], tomb) + card(140, ["Jars for bread", "and beer"], jars) + card(272, ["Meat sent in", "every day"], meat) +
    '<text class="svgt" x="200" y="194" text-anchor="middle" style="font-size:15px">Clues from Giza</text></svg>';
}

function mythEvidenceSVG() {
  const ink = "#1d2b3a";
  return '<svg viewBox="0 0 400 210" role="img" aria-label="A story told long afterwards compared with evidence found at Giza">' +
    '<rect x="10" y="12" width="180" height="170" rx="10" fill="#f3d9d9" stroke="' + ink + '" stroke-width="2.5"/>' +
    '<text class="svgt" x="100" y="40" text-anchor="middle" style="font-size:18px">The story</text>' +
    '<text class="svgt" x="100" y="70" text-anchor="middle" style="font-size:15px">Told long afterwards</text><text class="svgt" x="100" y="92" text-anchor="middle" style="font-size:15px">and in films</text>' +
    '<text class="svgt" x="100" y="126" text-anchor="middle" style="font-size:15px">Says: slaves</text><text class="svgt" x="100" y="148" text-anchor="middle" style="font-size:15px">built the pyramids</text>' +
    '<rect x="210" y="12" width="180" height="170" rx="10" fill="#d9eee4" stroke="' + ink + '" stroke-width="2.5"/>' +
    '<text class="svgt" x="300" y="40" text-anchor="middle" style="font-size:18px">The evidence</text>' +
    '<text class="svgt" x="300" y="70" text-anchor="middle" style="font-size:15px">Found at Giza</text>' +
    '<text class="svgt" x="300" y="100" text-anchor="middle" style="font-size:15px">Proper tombs</text><text class="svgt" x="300" y="122" text-anchor="middle" style="font-size:15px">Bread and beer jars</text><text class="svgt" x="300" y="144" text-anchor="middle" style="font-size:15px">Hard work in the bones</text>' +
    '<text class="svgt" x="200" y="202" text-anchor="middle" style="font-size:15px">Always check the story against the evidence</text></svg>';
}

function societyPyramidSVG(hi) {
  const ink = "#1d2b3a";
  const tiers = ["Pharaoh", "Vizier, governors", "Priests, scribes", "Craftspeople", "Farmers"];
  const fills = ["#f0b429", "#7fc4b0", "#a8d8c8", "#c9e6dc", "#e2f2ec"];
  const apex = 130, top0 = 14, th = 33;
  const wd = function (y) { return 6 + (y - top0) * 0.7; };
  let out = '<svg viewBox="0 0 400 210" role="img" aria-label="Ancient Egyptian society drawn as a pyramid with the pharaoh at the top and farmers at the bottom">';
  tiers.forEach(function (t, i) {
    const y1 = top0 + i * th, y2 = y1 + th;
    const on = hi === i;
    const dim = hi >= 0 && !on ? ' opacity=".5"' : "";
    const pts = (apex - wd(y1)) + "," + y1 + " " + (apex + wd(y1)) + "," + y1 + " " + (apex + wd(y2)) + "," + y2 + " " + (apex - wd(y2)) + "," + y2;
    out += '<g' + dim + '><polygon points="' + pts + '" fill="' + (on ? "#f0b429" : fills[i]) + '" stroke="' + ink + '" stroke-width="' + (on ? 3.5 : 2) + '" stroke-linejoin="round"/>' +
      '<text class="svgt" x="262" y="' + Math.round(y1 + th / 2 + 5) + '" style="font-size:15px">' + t + "</text></g>";
  });
  out += '<text class="svgt" x="130" y="' + Math.round(top0 + 4 * th + th / 2 + 5) + '" text-anchor="middle" style="font-size:14px">Most people</text>';
  return out + '<text class="svgt" x="200" y="206" text-anchor="middle" style="font-size:13px">A simple picture. Real life had more layers.</text></svg>';
}

defTopic({
  id: "his-egypt",
  subject: "social",
  year: 4,
  strand: "Earliest civilisations",
  title: "Ancient Egypt",
  status: "draft",
  sources: [
    { id: "NC-Y56-HIS", text: "National Curriculum in England, history, key stage 2: the achievements of the earliest civilisations, with Ancient Egypt as one of four depth-study options (checked 21 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-history-programmes-of-study/national-curriculum-in-england-history-programmes-of-study" },
    { id: "CARNEGIE-NILE", text: "Carnegie Museum of Natural History, Egypt and the Nile: the Blue Nile brings the annual flood (inundation) and most of the river's water and silt; Kemet means black land, the fertile Nile Valley, and Deshret means red land, the hot dry desert; most cemeteries were in the desert, where the flood would not disturb graves and the dry climate preserved tombs (checked 21 Dec 2026).", url: "https://carnegiemnh.org/egypt-and-the-nile" },
    { id: "SMITHSONIAN-SOILS", text: "Smithsonian, Forces of Change, Nile River Egypt: every summer the Nile flooded and carried rich silt onto fields; the floodwaters also washed salts out of the soil (checked 21 Dec 2026).", url: "https://forces.si.edu/soils/02_08_03.html" },
    { id: "NG-NILE-FLOOD", text: "National Geographic, Why ancient Egyptians needed the flooding of the Nile: the flood was an annual summertime event that deposited dark fertile silt, a natural fertiliser that supported a dense population; without the Nile, Egypt would be desert (checked 21 Dec 2026).", url: "https://www.nationalgeographic.com/history/article/nile-flooding-ancient-egypt" },
    { id: "ROM-FARMING", text: "Royal Ontario Museum, Egypt farming: each year the fields were enriched by new silt, so farmers could grow rich crops without extra fertiliser (checked 21 Dec 2026).", url: "https://rom.on.ca/fr/node/9046" },
    { id: "WHE-NILE", text: "World History Encyclopedia, The Nile: the river flows about 6,650 km north to the Mediterranean Sea, an unusual direction for a river (checked 21 Dec 2026).", url: "https://worldhistory.org/nile" },
    { id: "HISTORY-NILE", text: "History.com, Why the Nile River was so important to ancient Egypt: Herodotus wrote that Egypt was given to them by the river; the Nile gave fertile soil, water for irrigation and a route for moving materials (checked 21 Dec 2026).", url: "https://www.history.com/articles/ancient-egypt-nile-river" },
    { id: "OAK-NILE", text: "Oak National Academy, Why was the River Nile important to the Ancient Egyptians (Year 4 history): Egypt is mostly desert, and the Nile makes a fertile green valley across it (checked 21 Dec 2026).", url: "https://www.thenational.academy/pupils/lessons/why-was-the-river-nile-important-to-the-ancient-egyptians-cgwkgr/video" },
    { id: "NG-GIZA", text: "National Geographic, How were the Pyramids of Giza built: the Giza pyramids were built some 4,500 years ago in the Old Kingdom (checked 21 Dec 2026).", url: "https://www.nationalgeographic.com/history/article/giza-pyramids" },
    { id: "WHE-GIZA", text: "World History Encyclopedia: the Great Pyramid of Giza was built about 2560 BCE as the tomb of Pharaoh Khufu (checked 21 Dec 2026).", url: "https://www.worldhistory.org/Great_Pyramid_of_Giza/" },
    { id: "EH-STONEHENGE", text: "English Heritage, History of Stonehenge: the central stone settings were set up in about 2500 BC (checked 21 Dec 2026).", url: "https://www.english-heritage.org.uk/visit/places/stonehenge/history-and-stories/history/" },
    { id: "MET-TIME", text: "Metropolitan Museum of Art, Telling Time in Ancient Egypt: by about 2450 BC the Egyptians had a civil calendar of twelve months of thirty days, in three seasons of four months, Inundation (Akhet), Emergence (Peret) and Harvest (Shemu), with five extra days at the end (checked 21 Dec 2026).", url: "https://www.metmuseum.org/essays/telling-time-in-ancient-egypt" },
    { id: "EGST-SEASONS", text: "Egyptian Streets, A Year in Three Seasons: the seasons were inundation (Akhet), growth (Peret) and harvest (Shemu), based on the Nile. Secondary source, to be confirmed by a second reviewer (checked 21 Dec 2026).", url: "https://egyptianstreets.com/2022/01/28/a-year-in-three-seasons-ancient-egypts-calendar/" },
    { id: "NG-NILOMETER", text: "National Geographic, Ancient Device for Determining Taxes Discovered in Egypt: a nilometer calculated the flood level; an inadequate flood often caused famine and one that was too high swept away houses and ruined crops; the level was used to predict the harvest and taxes (checked 21 Dec 2026).", url: "https://www.nationalgeographic.com/history/article/160517-nilometer-discovered-ancient-egypt-nile-river-archaeology" },
    { id: "ARCH-NILE", text: "Archaeology magazine, The Limits of the Nile: nilometers were developed to gauge and help forecast each year's flood, and priests monitored water levels daily (checked 21 Dec 2026).", url: "https://archaeology.org/issues/march-april-2023/collection/egypt-thmuis-nilometer/the-ancient-promise-of-water/" },
    { id: "CBC-PYRAMID", text: "CBC News, Tombs suggest pyramids not built by slaves (Jan 2010): tombs near Giza belonged to workers who were paid labourers; Herodotus described builders as slaves, a myth Egyptologists say was spread by films (checked 21 Dec 2026).", url: "https://www.cbc.ca/technology/story/2010/01/11/tech-egypt-pyramid.html" },
    { id: "CBS-PYRAMID", text: "CBS News, More Evidence Slaves Didn't Build Pyramids (Jan 2010): workers' tombs from the 4th Dynasty held jars for beer and bread and no gold; about 10,000 labourers were supplied with meat from farms (checked 21 Dec 2026).", url: "https://www.cbsnews.com/news/more-evidence-slaves-didnt-build-pyramids" },
    { id: "CSM-PYRAMID", text: "Christian Science Monitor, Egypt says Jewish slaves didn't build pyramids (Jan 2010): the builders were not slaves but led lives of hard labour; their skeletons show arthritis (checked 21 Dec 2026).", url: "https://www.csmonitor.com/World/2010/0111/Egypt-says-Jewish-slaves-didn-t-build-pyramids" },
    { id: "HARVARD-LEHNER", text: "Harvard Magazine, Who Built the Pyramids?: archaeologist Mark Lehner found the city of the pyramid builders, who were not slaves (checked 21 Dec 2026).", url: "https://www.harvardmagazine.com/2003/07/who-built-the-pyramids-html" },
    { id: "WHE-SOCIAL", text: "World History Encyclopedia, Social Structure in Ancient Egypt: a hierarchy with the king at the top, then the vizier, court, priests and scribes, regional governors, craftspeople, overseers and farmers; taxes were collected through the vizier's office; Egypt had no coins until the Persians in 525 BCE (checked 21 Dec 2026).", url: "https://www.worldhistory.org/article/1123/social-structure-in-ancient-egypt/" },
    { id: "ROM-SOCIAL", text: "Royal Ontario Museum, Social Structure: historians picture Egyptian society as a pyramid with the king at the top and the vast mass of peasants at the bottom (checked 21 Dec 2026).", url: "https://rom.on.ca/fr/node/9001" },
    { id: "USH-SOCIAL", text: "ushistory.org, Egyptian Social Structure: scribes kept government records and had the rare skill of reading and writing; farmers paid taxes in grain (checked 21 Dec 2026).", url: "https://www.ushistory.org/civ/3b.asp" }
  ],
  levels: [
    {
      n: 1,
      think: "place",
      skill: "place-and-cause",
      lesson: [
        {
          say: "Welcome to Egypt, about 4,500 years ago. Look down from above. Most of Egypt is hot, dry desert. But one long river runs through it, the Nile. It flows north to the sea.",
          svg: nileMapSVG(false)
        },
        {
          say: "People need water and food to live. Look at the map again.",
          svg: nileMapSVG(false),
          reveal: nileMapSVG(true),
          predict: {
            q: "Where did most people in Egypt live?",
            options: ["Out in the desert, far from the river", "Close to the river, in the green valley", "High up on the sandy hills"],
            correct: 1,
            why: "Almost everyone lived close to the Nile. It gave them water, and the land beside it was good for growing food."
          }
        },
        {
          say: "Every summer the Nile rose and spilled over its banks. Watch one year at the river. The flood covers the fields, then the water goes down. It also washes the salt out of the soil.",
          draw: floodDraw
        },
        {
          say: "The flood has gone down. Look at the dark layer on the ground.",
          svg: floodSVG({ L: 168, s: 8, c: 0, cap: "The flood has gone down" }),
          reveal: floodSVG({ L: 168, s: 8, c: 1, label: true, cap: "Silt feeds the crops" }),
          predict: {
            q: "What did the flood leave behind on the fields?",
            options: ["Rich black silt", "Heavy red sand", "Salty water"],
            correct: 0,
            why: "The flood left rich black silt. It was a natural fertiliser, so crops grew well every year."
          }
        },
        {
          say: "The Egyptians had names for the two kinds of land. The rich dark soil beside the river was Kemet, the Black Land. The hot desert was Deshret, the Red Land. Most tombs were built out in the desert, where the flood could not reach them.",
          svg: twoLandsSVG()
        },
        {
          say: "So when did all this happen? Here is a ribbon of time. Every step along it is the same number of years. Today is on the right. Slide it back to the pyramids at Giza. They were built about 4,500 years ago. Press See it all to zoom out. In Britain, around the same time, people raised the stones at Stonehenge.",
          draw: function (el) { return drawRibbon(el, { from: -3500, to: 2026, ids: ["giza", "stonehenge", "chichen", "today"], focus: "giza" }); }
        },
        {
          say: "You will meet the Maya later on this journey. Their city of Chichén Itzá flourished about 1,100 years ago.",
          svg: ribbonCompareSVG(),
          predict: {
            q: "Which is closer to today?",
            options: ["Chichén Itzá, the Maya city", "The Giza pyramids", "They are the same distance"],
            correct: 0,
            why: "Chichén Itzá is about 1,100 years back. The Giza pyramids are about 4,500 years back, so they are much further away."
          }
        },
        {
          say: "So remember the chain. The Nile floods. The flood leaves silt. The silt helps crops grow. So people settled beside the river.",
          svg: chainSVG()
        }
      ],
      do: {
        engine: "explain",
        cfg: {
          title: "What happens next?",
          hint: "Think about the flood, the silt and the two lands.",
          cases: [
            {
              story: "Follow the Nile through one year at Giza.",
              slots: [
                { lead: "In summer, the Nile...", a: "rises and floods the fields", w: [{ t: "dries up completely", tag: "river-dries" }, { t: "turns to ice", tag: "climate-mix" }], hint: "The river rose and spilled over its banks." },
                { lead: "When the water goes down, it leaves behind...", a: "rich black silt", w: [{ t: "hot red sand", tag: "sand-confusion" }, { t: "salty mud", tag: "salt-confusion" }], hint: "The dark layer was silt." },
                { lead: "The silt makes the soil...", a: "good for growing crops", w: [{ t: "too wet to ever use", tag: "flood-harmful" }, { t: "good only for building", tag: "soil-use" }], hint: "Silt is a natural fertiliser." },
                { lead: "So most people settled...", a: "beside the river", w: [{ t: "far out in the desert", tag: "desert-living" }, { t: "on the sandy hills", tag: "desert-living" }], hint: "Think about where the water and food were." }
              ]
            },
            {
              story: "The Egyptians used two kinds of land in different ways.",
              slots: [
                { lead: "The fertile land beside the river was called...", a: "Kemet, the Black Land", w: [{ t: "Deshret, the Red Land", tag: "land-swap" }, { t: "Nile, the Blue Land", tag: "colour-guess" }], hint: "Black soil, black land." },
                { lead: "The hot, dry desert was called...", a: "Deshret, the Red Land", w: [{ t: "Kemet, the Black Land", tag: "land-swap" }, { t: "Giza, the Grey Land", tag: "colour-guess" }], hint: "Red sand, red land." },
                { lead: "Farmers worked on the...", a: "black land", w: [{ t: "red land", tag: "land-swap" }, { t: "open sea", tag: "sea-confusion" }], hint: "Farmers needed the silt." },
                { lead: "Tombs were built out in the...", a: "desert, where the flood could not reach", w: [{ t: "fields, where the flood would cover them", tag: "tomb-location" }, { t: "river, on the water", tag: "tomb-location" }], hint: "The flood could damage graves in the valley." }
              ]
            }
          ]
        }
      },
      quiz: [
        {
          q: "What was the dark, rich soil that the flood left behind called?",
          a: "Silt",
          w: [{ t: "Sand", tag: "sand-confusion" }, { t: "Salt", tag: "salt-confusion" }],
          why: "The flood carried rich black silt onto the fields. It acted as a natural fertiliser.",
          src: "NG-NILE-FLOOD"
        },
        {
          q: "Which way does the River Nile flow?",
          a: "North, towards the Mediterranean Sea",
          w: [{ t: "South, away from the sea", tag: "direction-wrong" }, { t: "East, into the desert", tag: "direction-wrong" }],
          why: "The Nile flows north to the Mediterranean Sea. That is an unusual direction for a river.",
          src: "WHE-NILE"
        },
        {
          q: "What did the Egyptians call the fertile land beside the river?",
          a: "Kemet, the Black Land",
          w: [{ t: "Deshret, the Red Land", tag: "land-swap" }, { t: "Nile, the Blue Land", tag: "colour-guess" }],
          why: "Kemet means black land. It is named after the dark soil. Deshret was the red desert.",
          src: "CARNEGIE-NILE"
        },
        {
          q: "About how long ago were the Giza pyramids built?",
          a: "About 4,500 years ago",
          w: [{ t: "About 450 years ago", tag: "time-scale-small" }, { t: "About 45,000 years ago", tag: "time-scale-large" }],
          why: "The Giza pyramids were built some 4,500 years ago.",
          src: "NG-GIZA"
        },
        {
          q: "Why did the Egyptians build most tombs out in the desert?",
          a: "The flood could not reach them, and the dry air kept them safe",
          w: [{ t: "The desert was nearer to the river", tag: "distance-guess" }, { t: "The desert was cooler and wetter than the valley", tag: "climate-guess" }],
          why: "The desert was an ideal place for tombs. The annual flood would not disturb graves, and the dry climate preserved them.",
          src: "CARNEGIE-NILE"
        }
      ]
    }    ,
    {
      n: 2,
      think: "apply",
      skill: "seasons-and-farming",
      lesson: [
        {
          say: "You know that the Nile floods and leaves silt. Farmers lived by that rhythm. The Egyptians split the year into three seasons, and each season had its own job.",
          svg: seasonsSVG(-1)
        },
        {
          say: "The first season was Akhet. This was the time of the flood. The fields were under water.",
          svg: seasonsSVG(0),
          predict: {
            q: "What could farmers do in the fields during Akhet?",
            options: ["Plant seeds in the flooded fields", "Wait for the water to go down", "Cut the wheat"],
            correct: 1,
            why: "The fields were under floodwater, so farmers had to wait. The flood was busy doing its work of leaving silt."
          }
        },
        {
          say: "Next came Peret. The water went down, the land came up again, and farmers planted seeds in the soft, silty soil. The crops grew.",
          svg: seasonsSVG(1)
        },
        {
          say: "The last season was Shemu, the harvest. The wheat was ripe, so farmers cut it. Then the Nile started to rise again, and the year went round once more.",
          svg: seasonsSVG(2),
          predict: {
            q: "Which season came after Shemu?",
            options: ["Peret, when seeds were planted", "Akhet, when the flood came again", "A fourth season, called Winter"],
            correct: 1,
            why: "The year is a circle. After the harvest the flood returns, so Akhet comes next. The Egyptians only had three seasons."
          }
        },
        {
          say: "Their calendar had twelve months of thirty days, with five extra days at the end. Each season had four months. A calendar like this helped everyone know when to expect the flood.",
          svg: seasonsSVG(-1)
        }
      ],
      do: {
        engine: "sort",
        cfg: {
          title: "Which season?",
          prompt: "Tap a job. Then tap the season when it happened.",
          afterPick: "Now tap the season where it belongs.",
          afterPick0: "Tap a job first.",
          hint: "Flood first. Then planting. Then harvest.",
          bins: [{ id: "akhet", label: "Akhet (flood)" }, { id: "peret", label: "Peret (growing)" }, { id: "shemu", label: "Shemu (harvest)" }],
          items: [
            { id: "rise", label: "The Nile rises", icon: "waves", bin: "akhet" },
            { id: "wait", label: "Fields under water", icon: "water", bin: "akhet" },
            { id: "sow", label: "Plant seeds in the silt", icon: "seedling", bin: "peret" },
            { id: "grow", label: "Young crops grow", icon: "seedling", bin: "peret" },
            { id: "cut", label: "Cut the wheat", icon: "wheat", bin: "shemu" },
            { id: "gather", label: "Gather the harvest", icon: "wheat", bin: "shemu" }
          ]
        }
      },
      quiz: [
        {
          q: "Which season was the time of the Nile flood?",
          a: "Akhet",
          w: [{ t: "Peret", tag: "season-swap" }, { t: "Shemu", tag: "season-swap" }],
          why: "Akhet means inundation, which is the flood. Peret was the growing season and Shemu was the harvest.",
          src: "MET-TIME"
        },
        {
          q: "In which season did farmers plant their seeds in the wet silt?",
          a: "Peret",
          w: [{ t: "Akhet", tag: "season-swap" }, { t: "Shemu", tag: "season-swap" }],
          why: "Peret came after the water went down. That is when seeds were planted and crops grew.",
          src: "EGST-SEASONS"
        },
        {
          q: "How many seasons did the Egyptians have in their year?",
          a: "Three, with four months in each",
          w: [{ t: "Four, like spring, summer, autumn and winter", tag: "our-seasons" }, { t: "Two, a wet one and a dry one", tag: "two-seasons" }],
          why: "The Egyptian civil calendar had three seasons, Akhet, Peret and Shemu, with four months in each.",
          src: "MET-TIME"
        },
        {
          q: "Why could farmers not plant crops during Akhet?",
          a: "The fields were covered by floodwater",
          w: [{ t: "It was far too cold", tag: "climate-mix" }, { t: "There was no soil in Egypt", tag: "soil-guess" }],
          why: "In Akhet the Nile covered the fields, so direct farming had to wait until the water went down.",
          src: "EGST-SEASONS"
        },
        {
          q: "How was the Egyptian civil year made up?",
          a: "Twelve months of 30 days, plus five extra days",
          w: [{ t: "Ten months of 36 days", tag: "number-guess" }, { t: "Twelve months of 31 days", tag: "modern-calendar-mix" }],
          why: "The civil calendar had twelve months of thirty days. Five extra days were added at the end of the year.",
          src: "MET-TIME"
        },
        {
          q: "What did the flood leave behind that helped crops to grow?",
          a: "Rich black silt",
          w: [{ t: "Hot red sand", tag: "sand-confusion" }, { t: "Salty water", tag: "salt-confusion" }],
          why: "The flood left rich black silt. It was a natural fertiliser.",
          src: "NG-NILE-FLOOD",
          spiral: true
        }
      ]
    },
    {
      n: 3,
      think: "predict",
      skill: "flood-risk",
      lesson: [
        {
          say: "The farmers needed the flood. But the flood was not the same size every year. Let us see what a flood that was too small could do.",
          svg: floodSVG({ L: 112, s: 0, c: 0, houses: true, cap: "A good flood covers the fields" })
        },
        {
          say: "This year the Nile rose only a little.",
          svg: floodSVG({ L: 150, s: 0, c: 0, houses: true, cap: "The river rises a little" }),
          reveal: floodSVG({ L: 146, s: 0, c: 0.2, houses: true, cap: "Most fields stay dry" }),
          predict: {
            q: "What would happen to the harvest?",
            options: ["It would be smaller, and people could go hungry", "It would be bigger than ever", "It would stay exactly the same"],
            correct: 0,
            why: "If the flood was too small, only a little land got silt. That often led to hunger."
          }
        },
        {
          say: "Now the opposite. This year the Nile rose far too high.",
          svg: floodSVG({ L: 112, s: 0, c: 0, houses: true, cap: "The river keeps rising" }),
          reveal: floodSVG({ L: 92, s: 0, c: 0, houses: true, cap: "Too high. Houses and crops are lost" }),
          predict: {
            q: "What could a flood that was too high do?",
            options: ["Wash away houses and ruin crops", "Make the best harvest ever", "Nothing at all"],
            correct: 0,
            why: "Too much water could sweep away houses and ruin the crops. The flood had to be just right."
          }
        },
        {
          say: "Egyptians wanted to know early how big the flood would be. So they built nilometers. A nilometer measured the height of the river. The yellow line shows a good flood.",
          svg: nilometerSVG(0.45, "A nilometer")
        },
        {
          say: "Priests watched the water level every day. A rising mark was news for the whole country.",
          svg: nilometerSVG(0.6, "A good flood"),
          predict: {
            q: "Why did officials want to know the flood level?",
            options: ["To guess how big the harvest and the taxes would be", "To decide the day of the week", "To measure how long the Nile was"],
            correct: 0,
            why: "The level helped them predict the harvest, and the tax that farmers would pay."
          }
        }
      ],
      do: {
        engine: "predict",
        cfg: {
          title: "Read the nilometer",
          beats: [
            {
              say: "The water mark is very low. It is far below the yellow line.",
              svg: nilometerSVG(0.22, "A low mark"),
              reveal: floodSVG({ L: 146, s: 0, c: 0.2, houses: true, cap: "A small flood. Most fields stay dry" }),
              predict: {
                q: "What do the priests expect?",
                options: ["A poor harvest, and a risk of hunger", "A giant harvest", "No Nile ever again"],
                correct: 0,
                why: "A low flood covers little land, so crops are fewer and hunger is a danger."
              }
            },
            {
              say: "Now the mark is high, far above the yellow line.",
              svg: nilometerSVG(0.95, "A very high mark"),
              reveal: floodSVG({ L: 92, s: 0, c: 0, houses: true, cap: "Too high. Houses and crops are lost" }),
              predict: {
                q: "What is the danger?",
                options: ["Houses and crops could be washed away", "The silt will turn to sand", "The desert will turn green"],
                correct: 0,
                why: "Too much water can destroy houses and ruin crops."
              }
            },
            {
              say: "This time the mark sits right on the yellow line.",
              svg: nilometerSVG(0.6, "A mark on the line"),
              reveal: floodSVG({ L: 112, s: 8, c: 1, houses: true, cap: "A good flood and a good harvest" }),
              predict: {
                q: "What do the priests expect?",
                options: ["Rich silt and a good harvest", "Hunger", "Wrecked houses"],
                correct: 0,
                why: "A good flood spreads silt over the fields. Crops grow well, and there is plenty of grain."
              }
            }
          ]
        }
      },
      quiz: [
        {
          q: "What often happened if the flood was too small?",
          a: "Not enough land was covered, so there was often hunger",
          w: [{ t: "There was a record harvest", tag: "flood-always-good" }, { t: "The river dried up forever", tag: "river-dries" }],
          why: "An inadequate flood covered only a small area of cropland, often resulting in famine.",
          src: "NG-NILOMETER"
        },
        {
          q: "What could a flood that was too high do?",
          a: "Wash away houses and ruin crops",
          w: [{ t: "Always give the best harvest", tag: "flood-always-good" }, { t: "Turn the silt to sand", tag: "sand-confusion" }],
          why: "A flood that was too high swept away structures on the plain and ruined crops.",
          src: "NG-NILOMETER"
        },
        {
          q: "What was a nilometer used for?",
          a: "Measuring the river level to forecast the flood",
          w: [{ t: "Telling the time of day", tag: "clock-confusion" }, { t: "Measuring how long the Nile was", tag: "length-confusion" }],
          why: "Nilometers were built to gauge the level of the Nile and help forecast each year's flood.",
          src: "ARCH-NILE"
        },
        {
          q: "Why did officials care about the flood level?",
          a: "It helped them predict the harvest and the taxes",
          w: [{ t: "It told them where to build tombs", tag: "tomb-location" }, { t: "It chose who became pharaoh", tag: "ruler-guess" }],
          why: "The flood level was used to predict the harvest, and so the taxes farmers would pay.",
          src: "NG-NILOMETER"
        },
        {
          q: "In which season did the Nile flood?",
          a: "Akhet",
          w: [{ t: "Peret", tag: "season-swap" }, { t: "Shemu", tag: "season-swap" }],
          why: "Akhet was the season of the flood.",
          src: "MET-TIME",
          spiral: true
        }
      ]
    },
    {
      n: 4,
      think: "evidence",
      skill: "weigh-evidence",
      lesson: [
        {
          say: "Many people say that slaves built the pyramids at Giza. A good historian does not just believe a story. She asks: what is the evidence?",
          svg: workersSVG("Who built the pyramids?")
        },
        {
          say: "Archaeologists found tombs near the pyramids. They belonged to the workers. The workers were buried with jars for bread and beer. The tombs held no gold.",
          svg: evidenceSVG(),
          predict: {
            q: "Which clue best shows the builders were looked after?",
            options: ["A film made long afterwards", "Tombs beside the pyramids with jars of bread and beer", "A story told by a traveller who was not there"],
            correct: 1,
            why: "Tombs and food found at the site are real evidence from the time. Slaves would not usually be given proper tombs."
          }
        },
        {
          say: "Archaeologist Mark Lehner found the town where the builders lived. Archaeologists think about 10,000 workers were fed, with meat sent in from farms.",
          svg: evidenceSVG()
        },
        {
          say: "That does not mean the work was easy.",
          svg: workersSVG("Hard work, but looked after"),
          predict: {
            q: "What do the workers' bones show?",
            options: ["Easy lives with no hard work", "Signs of arthritis from very hard work", "They were never alive"],
            correct: 1,
            why: "Their skeletons show arthritis and strain. They worked hard, but they were free workers who were fed and looked after."
          }
        },
        {
          say: "So where did the slave story come from? A Greek writer called Herodotus wrote that slaves built the pyramids, and later films repeated it. The evidence says something different.",
          svg: mythEvidenceSVG()
        }
      ],
      do: {
        engine: "claim",
        cfg: {
          title: "Check the claim",
          questions: [
            {
              story: "Omar says: Slaves built the pyramids. I saw it in a film.",
              q: "Is Omar right?",
              a: "No. The evidence says they were paid workers who were fed",
              w: [{ t: "Yes. A film is the best evidence there is", tag: "trust-film" }, { t: "Yes. Everybody says so, so it must be true", tag: "everyone-says" }],
              why: "Tombs, food and a workers' town all point to paid workers. A film is a story, not evidence.",
              src: "CBC-PYRAMID"
            },
            {
              story: "Lina says: The workers were buried with nothing, because nobody cared about them.",
              q: "Is Lina right?",
              a: "No. Their tombs held jars of bread and beer",
              w: [{ t: "Yes. They had no tombs at all", tag: "no-tombs" }, { t: "Yes. Their tombs were full of gold", tag: "treasure-guess" }],
              why: "The workers' tombs held bread and beer jars but no gold. Someone cared enough to bury them properly.",
              src: "CBS-PYRAMID"
            },
            {
              story: "Sami says: The workers had easy lives, because they were looked after.",
              q: "Is Sami right?",
              a: "No. Their bones show arthritis and hard work",
              w: [{ t: "Yes. Their skeletons show no sign of work", tag: "easy-life" }, { t: "Yes. They only worked for one hour a day", tag: "easy-life" }],
              why: "Being looked after is not the same as an easy life. Their skeletons show a life of hard labour.",
              src: "CSM-PYRAMID"
            }
          ]
        }
      },
      quiz: [
        {
          q: "What did archaeologists find in the tombs of the pyramid workers?",
          a: "Jars for bread and beer, but no gold",
          w: [{ t: "Chests of gold", tag: "treasure-guess" }, { t: "Chains and whips", tag: "film-myth" }],
          why: "The workers' tombs held bread and beer jars. They held no gold or valuables.",
          src: "CBS-PYRAMID"
        },
        {
          q: "Who does the evidence say built the pyramids?",
          a: "Paid workers who were fed and looked after",
          w: [{ t: "Slaves chained together", tag: "film-myth" }, { t: "Only the pharaoh's family", tag: "ruler-guess" }],
          why: "The evidence suggests paid labourers, not the slaves of popular imagination.",
          src: "CBC-PYRAMID"
        },
        {
          q: "What do the workers' skeletons show?",
          a: "Arthritis and a life of hard work",
          w: [{ t: "Easy lives with no work", tag: "easy-life" }, { t: "That they were all very old", tag: "age-guess" }],
          why: "Their bones show arthritis. The builders were free workers, but they worked hard.",
          src: "CSM-PYRAMID"
        },
        {
          q: "Why should you check a film against evidence?",
          a: "A film is made to entertain, and it can repeat a myth",
          w: [{ t: "Films are always right about history", tag: "trust-film" }, { t: "Films never mention the past", tag: "film-never" }],
          why: "Egyptologists say the slave story was spread by films. Real evidence comes from what is found.",
          src: "CBC-PYRAMID"
        },
        {
          q: "About how long ago were the Giza pyramids built?",
          a: "About 4,500 years ago",
          w: [{ t: "About 450 years ago", tag: "time-scale-small" }, { t: "About 45,000 years ago", tag: "time-scale-large" }],
          why: "The Giza pyramids were built some 4,500 years ago.",
          src: "NG-GIZA",
          spiral: true
        }
      ]
    },
    {
      n: 5,
      think: "connect",
      skill: "system-of-society",
      lesson: [
        {
          say: "Now let us put it all together. Egypt had a ruler, helpers and workers. People often draw Egyptian society as a pyramid. The pharaoh is at the top. The widest layer holds the most people.",
          svg: societyPyramidSVG(-1)
        },
        {
          say: "Look at the layers again.",
          svg: societyPyramidSVG(-1),
          reveal: societyPyramidSVG(4),
          predict: {
            q: "Which layer had the most people?",
            options: ["The pharaoh and his family", "Priests and scribes", "Farmers"],
            correct: 2,
            why: "Farmers were the vast mass of the people, at the bottom of the pyramid."
          }
        },
        {
          say: "A king could not run all of Egypt alone. His chief helper was the vizier. Taxes were collected through the vizier's office, stored, and then shared back out.",
          svg: societyPyramidSVG(1),
          predict: {
            q: "Egypt had no coins at first. What did farmers pay as tax?",
            options: ["Coins", "Grain and other goods", "Gold bars"],
            correct: 1,
            why: "Egypt had no money at first, so people traded goods and paid tax with grain and other goods."
          }
        },
        {
          say: "Scribes kept written records, and priests looked after the temples. Most children grew up to do the same job as their parents.",
          svg: societyPyramidSVG(2)
        },
        {
          say: "Now see how the whole story joins up.",
          svg: chainSVG(["A good flood brings silt", "Farmers grow a big harvest", "Grain is taxed, stored, shared", "Workers are fed to build tombs"])
        }
      ],
      do: {
        engine: "explain",
        cfg: {
          title: "Join it up",
          hint: "Think about the pyramid of society, the flood and the evidence.",
          cases: [
            {
              story: "Who did what in Egyptian society?",
              slots: [
                { lead: "At the top of society was the...", a: "pharaoh, the king", w: [{ t: "vizier, the helper", tag: "rank-swap" }, { t: "scribe, the writer", tag: "rank-confusion" }], hint: "Look at the very top of the pyramid." },
                { lead: "The king's chief helper was the...", a: "vizier", w: [{ t: "farmer", tag: "rank-confusion" }, { t: "craftsman", tag: "rank-confusion" }], hint: "Taxes were collected through his office." },
                { lead: "Most people in Egypt were...", a: "farmers", w: [{ t: "priests", tag: "majority-guess" }, { t: "scribes", tag: "majority-guess" }], hint: "The widest layer, at the bottom." },
                { lead: "Scribes were important because they...", a: "kept written records", w: [{ t: "built the pyramids alone", tag: "builder-guess" }, { t: "ploughed the fields", tag: "job-swap" }], hint: "Their name comes from writing." }
              ]
            },
            {
              story: "How did the Nile shape everything?",
              slots: [
                { lead: "A good flood brought...", a: "rich silt and a big harvest", w: [{ t: "hunger", tag: "flood-low-confuse" }, { t: "wrecked houses", tag: "flood-high-confuse" }], hint: "Think about silt." },
                { lead: "A flood that was too low often led to...", a: "hunger", w: [{ t: "a record harvest", tag: "flood-always-good" }, { t: "washed away houses", tag: "flood-high-confuse" }], hint: "Little land got silt." },
                { lead: "Officials used the flood level to guess...", a: "the harvest and the taxes", w: [{ t: "the day of the week", tag: "clock-confusion" }, { t: "who would be king", tag: "ruler-guess" }], hint: "Think about the nilometer." },
                { lead: "The pyramid builders were...", a: "workers who were fed and looked after", w: [{ t: "slaves with no food", tag: "film-myth" }, { t: "only the pharaoh's family", tag: "ruler-guess" }], hint: "Think about the tombs, the bread and the beer." }
              ]
            }
          ]
        }
      },
      quiz: [
        {
          q: "Who was at the very top of Egyptian society?",
          a: "The pharaoh",
          w: [{ t: "The vizier", tag: "rank-swap" }, { t: "The scribes", tag: "rank-confusion" }],
          why: "The king, or pharaoh, was at the top. The vizier was his chief helper.",
          src: "WHE-SOCIAL"
        },
        {
          q: "Which group made up most of the people in Egypt?",
          a: "Farmers",
          w: [{ t: "Priests", tag: "majority-guess" }, { t: "Scribes", tag: "majority-guess" }],
          why: "Farmers were the vast mass at the bottom of the social pyramid.",
          src: "ROM-SOCIAL"
        },
        {
          q: "What did the vizier do?",
          a: "Helped the king rule, and took charge of tax collection",
          w: [{ t: "Built the pyramids himself", tag: "builder-guess" }, { t: "Read the nilometer every day", tag: "job-swap" }],
          why: "Taxes were levied and collected through the vizier's office.",
          src: "WHE-SOCIAL"
        },
        {
          q: "What was the job of a scribe?",
          a: "Keeping written records",
          w: [{ t: "Pulling stone blocks", tag: "job-swap" }, { t: "Leading the army", tag: "job-swap" }],
          why: "Scribes could read and write, and they kept the government's records.",
          src: "USH-SOCIAL"
        },
        {
          q: "Why was the size of the flood so important to taxes?",
          a: "A good flood meant more crops, so there was more to collect",
          w: [{ t: "Floods were never taxed", tag: "flood-tax-confuse" }, { t: "A flood decided who paid nothing", tag: "flood-tax-confuse" }],
          why: "The flood level was used to predict the harvest and the taxes.",
          src: "NG-NILOMETER",
          spiral: true
        },
        {
          q: "Who built the pyramids, according to the evidence?",
          a: "Paid workers who were fed and looked after",
          w: [{ t: "Slaves chained together", tag: "film-myth" }, { t: "Only soldiers", tag: "ruler-guess" }],
          why: "Tombs, food and a workers' town suggest free labourers, not slaves.",
          src: "CBC-PYRAMID",
          spiral: true
        }
      ]
    }

  ]
});
