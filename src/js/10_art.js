const STAR_POINTS = "562,44 564.4,50.8 571.5,50.9 565.8,55.2 567.9,62.1 562,58 556.1,62.1 558.2,55.2 552.5,50.9 559.6,50.8";

function starSVG() {
  return '<svg viewBox="548 40 28 26" aria-hidden="true"><polygon points="' + STAR_POINTS +
    '" fill="#f0b429" stroke="#b9810b" stroke-width="1"/></svg>';
}

function iconSVG(id) {
  if (id === "science") {
    return '<svg viewBox="90 144 80 96" role="img" aria-label="Flask"><rect x="120" y="150" width="20" height="26" fill="#dfe8fb" stroke="#1d2b3a" stroke-width="1.5"/>' +
      '<path d="M120 176L100 226Q98 234 108 234H152Q162 234 160 226L140 176Z" fill="#dfe8fb" stroke="#1d2b3a" stroke-width="1.5"/>' +
      '<polygon points="104,214 156,214 160,226 158,232 102,232 100,226" fill="#2f5fd0"/>' +
      '<circle cx="124" cy="224" r="4" fill="#fff"/><circle cx="140" cy="227" r="3" fill="#fff"/></svg>';
  }
  if (id === "social") {
    return '<svg viewBox="288 148 84 84" role="img" aria-label="Globe"><circle cx="330" cy="190" r="38" fill="#cfe9e0" stroke="#1d2b3a" stroke-width="1.5"/>' +
      '<path d="M310 175q10-10 22-2q6 10-8 16q-10 4-14-14Z" fill="#17856b"/><path d="M335 200q12-4 16 6q-4 12-14 8q-6-6-2-14Z" fill="#17856b"/>' +
      '<ellipse cx="330" cy="190" rx="16" ry="38" fill="none" stroke="#1d2b3a" stroke-width="1"/><path d="M292 190H368" stroke="#1d2b3a" stroke-width="1"/></svg>';
  }
  return '<svg viewBox="480 152 100 82" role="img" aria-label="Book"><rect x="484" y="156" width="92" height="74" rx="4" fill="#8a4a9e"/>' +
    '<path d="M530 162Q510 156 490 162V224Q510 218 530 224Z" fill="#fbfbf4" stroke="#1d2b3a" stroke-width="1"/>' +
    '<path d="M530 162Q550 156 570 162V224Q550 218 530 224Z" fill="#fbfbf4" stroke="#1d2b3a" stroke-width="1"/>' +
    '<path d="M498 178H522M498 188H522M498 198H516M538 178H562M538 188H562M538 198H556" stroke="#8a4a9e" stroke-width="2" fill="none"/></svg>';
}

function guideSVG() {
  return '<svg class="hoop" viewBox="56 342 118 90" role="img" aria-label="Hoopoe guide">' +
    '<rect x="62" y="398" width="22" height="8" rx="3" fill="#2b2b2b"/><rect x="70" y="398" width="4" height="8" fill="#fff"/>' +
    '<ellipse cx="100" cy="396" rx="30" ry="24" fill="#d8a56a"/><ellipse cx="96" cy="398" rx="20" ry="13" fill="#2b2b2b"/>' +
    '<path d="M82 394H110M80 400H108" stroke="#fff" stroke-width="2.5" fill="none"/>' +
    '<path d="M96 418V426M108 418V426" stroke="#3a2b25" stroke-width="2" fill="none"/>' +
    '<path d="M88 380L112 410" stroke="#17856b" stroke-width="4" fill="none"/>' +
    '<circle cx="126" cy="376" r="14" fill="#d8a56a"/>' +
    '<polygon points="116,366 112,350 120,360 122,346 128,358 133,348 134,362 140,356 138,370" fill="#d8a56a" stroke="#8a5a2b" stroke-width="1"/>' +
    '<path d="M138 378Q158 380 166 392" stroke="#3a2b25" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<circle cx="130" cy="374" r="2.5" fill="#1d2b3a"/></svg>';
}

function itemIcon(key) {
  const ink = "#1d2b3a";
  const open = '<svg class="ico" viewBox="0 0 60 60" aria-hidden="true">';
  const icons = {
    rock: '<polygon points="10,44 16,24 30,16 46,22 52,40 40,50 20,50" fill="#9aa0a6" stroke="' + ink + '" stroke-width="2"/>',
    ice: '<rect x="14" y="14" width="32" height="32" rx="4" fill="#d6ecf7" stroke="' + ink + '" stroke-width="2"/><path d="M20 22L28 20" stroke="#fff" stroke-width="3"/>',
    water: '<path d="M30 10C30 10 14 30 14 40a16 16 0 0 0 32 0C46 30 30 10 30 10Z" fill="#5fb3e6" stroke="' + ink + '" stroke-width="2"/>',
    milk: '<path d="M18 22L30 12L42 22V50H18Z" fill="#fbfbf4" stroke="' + ink + '" stroke-width="2"/><rect x="22" y="30" width="16" height="8" fill="#2f5fd0"/>',
    balloon: '<ellipse cx="30" cy="26" rx="16" ry="20" fill="#e86f6f" stroke="' + ink + '" stroke-width="2"/><polygon points="26,46 34,46 30,51" fill="#e86f6f" stroke="' + ink + '" stroke-width="1.5"/><path d="M30 51C26 55 34 56 30 59" fill="none" stroke="' + ink + '" stroke-width="1.5"/>',
    block: '<rect x="12" y="20" width="36" height="28" fill="#c9a46b" stroke="' + ink + '" stroke-width="2"/><path d="M12 28H48M12 38H48" stroke="#a2793f" stroke-width="2"/>',
    juice: '<path d="M16 14H44L40 52H20Z" fill="#fbfbf4" stroke="' + ink + '" stroke-width="2"/><path d="M18 26H42L40 52H20Z" fill="#f2a33a"/>',
    ruler: '<rect x="6" y="22" width="48" height="16" fill="#8ec9e8" stroke="' + ink + '" stroke-width="2"/><path d="M14 22V30M22 22V28M30 22V30M38 22V28M46 22V30" stroke="' + ink + '" stroke-width="1.5"/>',
    oil: '<rect x="22" y="10" width="16" height="10" fill="#fbfbf4" stroke="' + ink + '" stroke-width="2"/><path d="M18 20H42V52H18Z" fill="#fbfbf4" stroke="' + ink + '" stroke-width="2"/><path d="M20 30H40V50H20Z" fill="#e8c43a"/>',
    waves: '<path d="M6 24Q15 16 24 24T42 24T60 24M6 38Q15 30 24 38T42 38T60 38" fill="none" stroke="#5fb3e6" stroke-width="5" stroke-linecap="round"/><path d="M10 50H50" stroke="#6aa84f" stroke-width="5" stroke-linecap="round"/>',
    seedling: '<path d="M8 48H52" stroke="#3a2f2a" stroke-width="6" stroke-linecap="round"/><path d="M30 48V26" stroke="#4f9a3a" stroke-width="3.5"/><path d="M30 34Q18 32 16 20Q28 20 30 34Z" fill="#6aa84f" stroke="' + ink + '" stroke-width="2"/><path d="M30 30Q42 28 44 16Q32 16 30 30Z" fill="#6aa84f" stroke="' + ink + '" stroke-width="2"/>',
    wheat: '<path d="M30 54V16" stroke="#b78a35" stroke-width="3"/><ellipse cx="30" cy="14" rx="6" ry="9" fill="#d8b23a" stroke="' + ink + '" stroke-width="2"/><ellipse cx="22" cy="26" rx="5" ry="8" fill="#d8b23a" stroke="' + ink + '" stroke-width="2" transform="rotate(-25 22 26)"/><ellipse cx="38" cy="26" rx="5" ry="8" fill="#d8b23a" stroke="' + ink + '" stroke-width="2" transform="rotate(25 38 26)"/>',
    n0: '<ellipse cx="30" cy="30" rx="20" ry="12" fill="#e8dcc4" stroke="' + ink + '" stroke-width="2.5"/><path d="M14 30H46M30 20V40" stroke="' + ink + '" stroke-width="2" opacity=".5"/>',
    n5: mayaGlyph(5, 30, 24),
    n7: mayaGlyph(7, 30, 14),
    n10: mayaGlyph(10, 30, 18),
    tablet: '<rect x="10" y="14" width="40" height="32" rx="6" fill="#c9774a" stroke="' + ink + '" stroke-width="2.5"/><path d="M18 24l5 4-5 4M28 24l5 4-5 4M38 24l5 4-5 4M18 36l5 3-5 3M28 36l5 3-5 3" fill="none" stroke="' + ink + '" stroke-width="2"/>',
    stylus: '<path d="M10 48L46 12" stroke="#6b8f3a" stroke-width="7" stroke-linecap="round"/><path d="M10 48l4-4" stroke="' + ink + '" stroke-width="3"/>',
    paper: '<path d="M16 8H38L46 16V52H16Z" fill="#fbfbf4" stroke="' + ink + '" stroke-width="2.5"/><path d="M22 26H40M22 34H40M22 42H34" stroke="#9aa0a6" stroke-width="2"/>',
    pen: '<path d="M12 48L40 12L48 18L20 52Z" fill="#2f5fd0" stroke="' + ink + '" stroke-width="2.5" stroke-linejoin="round"/><path d="M12 48L16 56L22 50Z" fill="#1d2b3a"/>',
    turtle: '<ellipse cx="30" cy="32" rx="22" ry="16" fill="#b8a46a" stroke="' + ink + '" stroke-width="2.5"/><path d="M14 32H46M30 18V46M18 22L42 42M42 22L18 42" stroke="' + ink + '" stroke-width="1.8" opacity=".6"/>',
    bone: '<path d="M14 40Q8 34 14 28Q20 32 24 28L40 16Q44 10 50 14Q54 20 48 24Q42 22 38 26L24 40Q20 46 14 40Z" fill="#efe6cf" stroke="' + ink + '" stroke-width="2.5"/>',
    bath: '<rect x="8" y="16" width="44" height="32" fill="#b5553a" stroke="' + ink + '" stroke-width="2.5"/><rect x="16" y="24" width="28" height="16" fill="#5fb3e6" stroke="' + ink + '" stroke-width="2"/>',
    home: '<rect x="12" y="28" width="36" height="24" fill="#c8895a" stroke="' + ink + '" stroke-width="2.5"/><path d="M8 30L30 12L52 30Z" fill="#8a5a3a" stroke="' + ink + '" stroke-width="2.5" stroke-linejoin="round"/>',
    hall: '<rect x="8" y="26" width="44" height="26" fill="#d8c8a0" stroke="' + ink + '" stroke-width="2.5"/><path d="M14 26V52M22 26V52M30 26V52M38 26V52M46 26V52" stroke="' + ink + '" stroke-width="2"/><path d="M6 26L30 12L54 26Z" fill="#b8a46a" stroke="' + ink + '" stroke-width="2.5" stroke-linejoin="round"/>',
    beads: '<circle cx="14" cy="34" r="6" fill="#c9774a" stroke="' + ink + '" stroke-width="2"/><circle cx="26" cy="26" r="6" fill="#2f5fd0" stroke="' + ink + '" stroke-width="2"/><circle cx="38" cy="26" r="6" fill="#c9774a" stroke="' + ink + '" stroke-width="2"/><circle cx="48" cy="34" r="6" fill="#2f5fd0" stroke="' + ink + '" stroke-width="2"/>',
    helium: '<ellipse cx="30" cy="26" rx="16" ry="20" fill="#f0b429" stroke="' + ink + '" stroke-width="2"/><polygon points="26,46 34,46 30,51" fill="#f0b429" stroke="' + ink + '" stroke-width="1.5"/><path d="M30 51C26 55 34 56 30 59" fill="none" stroke="' + ink + '" stroke-width="1.5"/>'
  };
  return open + (icons[key] || "") + "</svg>";
}

function jarsSVG(kind) {
  const ink = "#1d2b3a";
  const jar = '<rect x="40" y="30" width="70" height="150" rx="6" fill="#eaf4f8" stroke="' + ink + '" stroke-width="2.5"/>';
  const dish = '<path d="M200 110H360V160Q360 180 340 180H220Q200 180 200 160Z" fill="#eaf4f8" stroke="' + ink + '" stroke-width="2.5"/>';
  const arrow = '<path d="M130 105H180" stroke="' + ink + '" stroke-width="3" fill="none"/><polygon points="180,97 194,105 180,113" fill="' + ink + '"/>';
  if (kind === "rock") {
    const rock = function (x, y) {
      return '<polygon points="' + (x + 0) + "," + (y + 24) + " " + (x + 8) + "," + (y + 4) + " " + (x + 26) + "," + y + " " + (x + 40) + "," + (y + 10) + " " + (x + 44) + "," + (y + 26) + " " + (x + 24) + "," + (y + 32) + '" fill="#9aa0a6" stroke="' + ink + '" stroke-width="2"/>';
    };
    return '<svg viewBox="0 0 400 200" role="img" aria-label="The same rock in a tall jar and in a wide dish">' + jar + rock(53, 144) + arrow + dish + rock(258, 144) + "</svg>";
  }
  if (kind === "water") {
    return '<svg viewBox="0 0 400 200" role="img" aria-label="Water in a tall jar, then poured into a wide dish where it spreads out flat">' +
      jar + '<rect x="42" y="90" width="66" height="88" fill="#5fb3e6"/>' + arrow + dish +
      '<path d="M202 140H358V160Q358 178 340 178H220Q202 178 202 160Z" fill="#5fb3e6"/></svg>';
  }
  return "";
}

function testsSVG() {
  const ink = "#1d2b3a";
  const panel = function (x, title) {
    return '<rect x="' + x + '" y="10" width="120" height="180" rx="8" fill="#fbfbf4" stroke="' + ink + '" stroke-width="2"/>' +
      '<text class="svgt" x="' + (x + 60) + '" y="36" text-anchor="middle">' + title + "</text>";
  };
  return '<svg viewBox="0 0 400 200" role="img" aria-label="Three tests: the shape test, the pour test and the open-the-lid test">' +
    panel(10, "Shape") + '<rect x="40" y="70" width="60" height="100" rx="5" fill="#eaf4f8" stroke="' + ink + '" stroke-width="2.5"/><rect x="52" y="136" width="36" height="32" fill="#c9a46b" stroke="' + ink + '" stroke-width="2"/>' +
    panel(140, "Pour") + '<g transform="rotate(38 200 90)"><rect x="176" y="56" width="48" height="76" rx="5" fill="#eaf4f8" stroke="' + ink + '" stroke-width="2.5"/><rect x="178" y="84" width="44" height="46" fill="#5fb3e6"/></g><path d="M236 118Q244 140 240 160" stroke="#5fb3e6" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M214 168H250" stroke="' + ink + '" stroke-width="3" fill="none"/>' +
    panel(270, "Open") + '<rect x="296" y="110" width="52" height="60" rx="5" fill="#eaf4f8" stroke="' + ink + '" stroke-width="2.5"/><rect x="354" y="152" width="26" height="8" rx="2" fill="#9aa0a6" stroke="' + ink + '" stroke-width="1.5"/>' +
    '<circle cx="310" cy="92" r="5" fill="#2f5fd0"/><circle cx="330" cy="76" r="5" fill="#2f5fd0"/><circle cx="350" cy="94" r="5" fill="#2f5fd0"/><circle cx="322" cy="58" r="5" fill="#2f5fd0"/><circle cx="348" cy="62" r="5" fill="#2f5fd0"/></svg>';
}

function lidSVG() {
  const ink = "#1d2b3a";
  let dots = "";
  const pts = [[60, 40], [120, 70], [200, 30], [260, 90], [330, 50], [90, 110], [170, 100], [300, 120], [230, 150], [350, 160], [40, 150], [150, 160]];
  pts.forEach(function (p) { dots += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#2f5fd0"/>'; });
  return '<svg viewBox="0 0 400 200" role="img" aria-label="The gas has spread out of the open jar into the whole room"><rect x="4" y="4" width="392" height="192" rx="8" fill="#f4f7ec" stroke="' + ink + '" stroke-width="2"/>' +
    '<rect x="170" y="130" width="60" height="60" rx="5" fill="#eaf4f8" stroke="' + ink + '" stroke-width="2.5"/><rect x="236" y="176" width="26" height="8" rx="2" fill="#9aa0a6" stroke="' + ink + '" stroke-width="1.5"/>' + dots + "</svg>";
}

function bowlsSVG() {
  const ink = "#1d2b3a";
  return '<svg viewBox="0 0 400 200" role="img" aria-label="The same water is tall in a thin glass and shallow in a wide bowl">' +
    '<rect x="60" y="30" width="60" height="150" rx="5" fill="#eaf4f8" stroke="' + ink + '" stroke-width="2.5"/>' +
    '<path d="M144 105H182" stroke="' + ink + '" stroke-width="3"/><polygon points="182,98 196,105 182,112" fill="' + ink + '"/>' +
    '<path d="M200 120H380V160Q380 180 360 180H220Q200 180 200 160Z" fill="#eaf4f8" stroke="' + ink + '" stroke-width="2.5"/>';
}
function bowlsAfterSVG() {
  const ink = "#1d2b3a";
  return '<svg viewBox="0 0 400 200" role="img" aria-label="The same water is tall in a thin glass and shallow in a wide bowl">' +
    '<rect x="60" y="30" width="60" height="150" rx="5" fill="#eaf4f8" stroke="' + ink + '" stroke-width="2.5"/><rect x="62" y="52" width="56" height="126" fill="#5fb3e6"/>' +
    '<path d="M144 105H182" stroke="' + ink + '" stroke-width="3"/><polygon points="182,98 196,105 182,112" fill="' + ink + '"/>' +
    '<path d="M200 120H380V160Q380 180 360 180H220Q200 180 200 160Z" fill="#eaf4f8" stroke="' + ink + '" stroke-width="2.5"/>' +
    '<path d="M203 138H377V160Q377 177 360 177H220Q203 177 203 160Z" fill="#5fb3e6"/></svg>';
}

function syringeSVG(kind, stage) {
  const ink = "#1d2b3a";
  const head = stage === "before" ? 150 : kind === "air" ? 270 : 158;
  const fill = kind === "water" ? '<rect x="' + (head + 14) + '" y="84" width="' + (330 - head - 14) + '" height="42" fill="#5fb3e6"/>' : "";
  let dots = "";
  if (kind === "air") {
    const n = 12, lo = head + 22, hi = 324;
    for (let k = 0; k < n; k++) {
      const x = lo + ((k * 37) % 100) / 100 * (hi - lo), y = 92 + ((k * 53) % 100) / 100 * 28;
      dots += '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="4.5" fill="#2f5fd0"/>';
    }
  }
  return '<svg viewBox="0 0 400 200" role="img" aria-label="A syringe with its end blocked and the plunger pushed in">' +
    '<rect x="120" y="80" width="220" height="50" rx="4" fill="#eaf4f8" stroke="' + ink + '" stroke-width="2.5"/>' + fill + dots +
    '<rect x="340" y="98" width="40" height="14" fill="#9aa0a6" stroke="' + ink + '" stroke-width="2"/><rect x="376" y="94" width="8" height="22" fill="#e86f6f" stroke="' + ink + '" stroke-width="2"/>' +
    '<rect x="' + head + '" y="84" width="14" height="42" fill="#8a6a4a" stroke="' + ink + '" stroke-width="2"/><rect x="' + (head - 90) + '" y="100" width="90" height="10" fill="#c9a46b" stroke="' + ink + '" stroke-width="2"/>' +
    '<rect x="' + (head - 100) + '" y="92" width="10" height="26" rx="3" fill="#8a6a4a" stroke="' + ink + '" stroke-width="2"/></svg>';
}

function sandSVG(kind) {
  const ink = "#1d2b3a";
  const heap = function (x) {
    return '<polygon points="' + x + ',165 ' + (x + 60) + ',95 ' + (x + 120) + ',165" fill="#e2c27d" stroke="' + ink + '" stroke-width="2"/>' +
      '<circle cx="' + (x + 40) + '" cy="150" r="2.5" fill="#b8944a"/><circle cx="' + (x + 70) + '" cy="135" r="2.5" fill="#b8944a"/><circle cx="' + (x + 58) + '" cy="156" r="2.5" fill="#b8944a"/><circle cx="' + (x + 84) + '" cy="154" r="2.5" fill="#b8944a"/>' +
      '<path d="M' + (x + 60) + ' 20V92" stroke="#e2c27d" stroke-width="5" stroke-dasharray="3 5" fill="none"/>';
  };
  const puddle = function (x) {
    return '<path d="M' + x + ' 165Q' + (x + 70) + ' 150 ' + (x + 140) + ' 165Z" fill="#5fb3e6" stroke="' + ink + '" stroke-width="2"/>' +
      '<path d="M' + (x + 70) + ' 20V146" stroke="#5fb3e6" stroke-width="5" stroke-dasharray="3 5" fill="none"/>';
  };
  const table = '<rect x="10" y="165" width="380" height="14" fill="#c9a46b" stroke="' + ink + '" stroke-width="2"/>';
  if (kind === "pile") return '<svg viewBox="0 0 400 200" role="img" aria-label="Sand poured onto a table makes a heap">' + table + heap(140) + "</svg>";
  return '<svg viewBox="0 0 400 200" role="img" aria-label="Sand makes a heap but water spreads out flat">' + table + heap(30) + puddle(230) + "</svg>";
}

function partsSVG() {
  const box = function (x, label, c) {
    return '<rect x="' + x + '" y="60" width="110" height="80" rx="10" fill="' + c + '" stroke="#1d2b3a" stroke-width="2.5"/><text class="svgt" x="' + (x + 55) + '" y="108" text-anchor="middle">' + label + "</text>";
  };
  const arrow = function (x) {
    return '<path d="M' + x + ' 100H' + (x + 24) + '" stroke="#1d2b3a" stroke-width="3" fill="none"/><polygon points="' + (x + 24) + ',92 ' + (x + 36) + ',100 ' + (x + 24) + ',108" fill="#1d2b3a"/>';
  };
  return '<svg viewBox="0 0 400 200" role="img" aria-label="A good explanation has three parts: what I tested, what I saw, and so what it is">' +
    box(10, "I tested", "#dfe8fb") + arrow(122) + box(145, "I saw", "#d4ede4") + arrow(257) + box(280, "So it is", "#ecd9f2") + "</svg>";
}

function mysterySVG() {
  return '<svg viewBox="0 0 400 200" role="img" aria-label="A mystery jar with a question mark"><rect x="150" y="40" width="100" height="130" rx="8" fill="#eaf4f8" stroke="#1d2b3a" stroke-width="3"/><rect x="160" y="26" width="80" height="16" rx="4" fill="#9aa0a6" stroke="#1d2b3a" stroke-width="2.5"/><text x="200" y="130" text-anchor="middle" font-size="80" style="font-family:var(--font-hand)" fill="#2f5fd0">?</text></svg>';
}
