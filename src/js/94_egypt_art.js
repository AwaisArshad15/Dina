// Egypt: seasons, evidence and the society pyramid as scenes.

function palmTop(x, y, s) {
  return '<g transform="translate(' + x + "," + y + ") scale(" + s + ')"><path d="M-2 0Q0 -22 3 -44" stroke="#6b4a2f" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M3 -44Q-14 -52 -26 -40M3 -44Q-6 -60 -20 -62M3 -44Q10 -62 26 -58M3 -44Q18 -50 28 -38" stroke="#2f6b46" stroke-width="4" fill="none" stroke-linecap="round"/></g>';
}

function seasonsSVG(hi) {
  const ink = "#1d2b3a";
  const names = [["Akhet", "Flood"], ["Peret", "Growing"], ["Shemu", "Harvest"]];
  const tops = ["#bfe0f4", "#cfe8f4", "#f6e3b0"];
  let out = '<svg viewBox="0 0 400 210" role="img" aria-label="The three Egyptian seasons: Akhet, Peret and Shemu"><defs>';
  const ids = [kid(), kid(), kid()];
  tops.forEach(function (t, i) { out += kGrad(ids[i], [[0, t], [1, "#fbfbf4"]]); });
  out += '<clipPath id="scp"><rect x="0" y="0" width="124" height="150" rx="12"/></clipPath></defs>';
  const scenes = [
    '<g data-grow="0.35" data-bx="0" data-by="150" data-delay="800" data-ms="2400"><rect width="130" height="150" fill="#5fb3e6"/><path d="M0 70Q16 62 32 70T64 70T96 70T128 70M0 90Q16 82 32 90T64 90T96 90T128 90M0 112Q16 104 32 112T64 112T96 112T128 112" fill="none" stroke="#fbfbf4" stroke-width="3" class="kshim"/></g>' + palmTop(24, 76, 0.8) + palmTop(104, 80, 0.7) + '<rect x="40" y="60" width="26" height="16" fill="#d49a68" stroke="' + ink + '" stroke-width="1.6"/><path d="M36 60L53 48L70 60Z" fill="#b5553a" stroke="' + ink + '" stroke-width="1.6"/>',
    '<rect width="130" height="150" fill="#e8f2d6"/><path d="M0 100H130V150H0Z" fill="#2b211c"/><path d="M0 100H130" stroke="' + ink + '" stroke-width="1.5"/>' + '<g data-grow="0.05" data-bx="0" data-by="100" data-delay="1000" data-ms="2600">' + [20, 48, 76, 104].map(function (x) { return '<path d="M' + x + ' 100V84" stroke="#4f9a3a" stroke-width="3"/><path d="M' + x + ' 90Q' + (x - 9) + ' 88 ' + (x - 11) + ' 78Q' + (x - 2) + ' 80 ' + x + ' 90Z" fill="#6aa84f"/><path d="M' + x + ' 88Q' + (x + 9) + ' 86 ' + (x + 11) + ' 76Q' + (x + 2) + ' 78 ' + x + ' 88Z" fill="#7bbd5a"/>'; }).join("") + '</g>' + kFigure(66, 142, 0.5, { robe: "#f2ead6", trim: "#c8761f", item: "basket", skin: "#8a5a3a" }),
    '<rect width="130" height="150" fill="#fbf0c8"/><path d="M0 100H130V150H0Z" fill="#9c7a52"/><path d="M0 100H130" stroke="' + ink + '" stroke-width="1.5"/>' + '<g data-grow="0.3" data-bx="0" data-by="100" data-delay="700" data-ms="1800">' + [14, 34, 54, 74, 94, 114].map(function (x) { return '<path d="M' + x + ' 100V60" stroke="#b78a35" stroke-width="3"/><ellipse cx="' + x + '" cy="54" rx="5" ry="11" fill="#d8b23a" stroke="' + ink + '" stroke-width="1.4"/>'; }).join("") + '</g>' + kFigure(78, 142, 0.5, { robe: "#f2ead6", trim: "#c8761f", pose: "hold", skin: "#8a5a3a", walk: 30, walkMs: 2600, walkDelay: 900 }) + '<path d="M96 126Q106 108 118 114L112 128Z" fill="#c9a24a" stroke="' + ink + '" stroke-width="1.4"/>'
  ];
  names.forEach(function (n, i) {
    const x = 6 + i * 132, on = hi === -1 || hi === i;
    out += '<g opacity="' + (on ? 1 : 0.4) + '" data-seq="' + i + '/3" data-rise="14" data-ms="900"><g transform="translate(' + x + ',6)" clip-path="url(#scp)">' + scenes[i] + '</g>' +
      '<rect x="' + x + '" y="6" width="124" height="150" rx="12" fill="none" stroke="' + (hi === i ? "#f0b429" : ink) + '" stroke-width="' + (hi === i ? 5 : 2.4) + '"/>' +
      '<rect x="' + (x + 14) + '" y="14" width="96" height="26" rx="13" fill="#fbfbf4" stroke="' + ink + '" stroke-width="1.8"/><text class="svgt" x="' + (x + 62) + '" y="33" text-anchor="middle" style="font-size:16px">' + n[0] + "</text>" +
      '<text class="svgt" x="' + (x + 62) + '" y="176" text-anchor="middle" style="font-size:16px">' + n[1] + "</text></g>";
  });
  out += '<text class="svgt" x="200" y="198" text-anchor="middle" style="font-size:12px">Four months of 30 days each, then five extra days</text></svg>';
  return out;
}

function evidenceSVG() {
  const ink = "#1d2b3a";
  const bg = kid();
  let o = '<svg viewBox="0 0 400 210" role="img" aria-label="Clues from Giza: tombs, jars for bread and beer, and meat"><defs>' + kGrad(bg, [[0, "#f6e8c4"], [1, "#e6d3a0"]]) + '<clipPath id="ev0"><rect x="8" y="8" width="120" height="140" rx="12"/></clipPath><clipPath id="ev1"><rect x="140" y="8" width="120" height="140" rx="12"/></clipPath><clipPath id="ev2"><rect x="272" y="8" width="120" height="140" rx="12"/></clipPath></defs><rect width="400" height="210" rx="8" fill="url(#' + bg + ')"/>';
  const scenes = [
    '<rect x="8" y="8" width="120" height="140" fill="#d9b982"/><path d="M8 110H128V148H8Z" fill="#b38e5a"/><path d="M40 110V70Q68 40 96 70V110Z" fill="#46382b" stroke="' + ink + '" stroke-width="2"/><path d="M50 110V76Q68 54 86 76V110Z" fill="#2a211c"/><path d="M58 98H78" stroke="#c9a24a" stroke-width="3"/><path d="M30 52L68 24L106 52Z" fill="#e0b860" stroke="' + ink + '" stroke-width="2"/>',
    '<rect x="140" y="8" width="120" height="140" fill="#f1e2bd"/><path d="M140 112H260V148H140Z" fill="#c9a46b"/>' +
      '<g transform="translate(162,62)"><path d="M0 14Q-6 40 6 54H30Q42 40 36 14Q34 4 24 2H12Q2 4 0 14Z" fill="#c8602f" stroke="' + ink + '" stroke-width="2"/><path d="M4 22H32" stroke="#e8c48a" stroke-width="3"/></g>' +
      '<g transform="translate(206,72)"><path d="M0 12Q-6 36 4 48H26Q36 36 30 12Q28 4 20 2H10Q2 4 0 12Z" fill="#b5553a" stroke="' + ink + '" stroke-width="2"/></g>' +
      '<ellipse cx="200" cy="124" rx="30" ry="9" fill="#d8b23a" stroke="' + ink + '" stroke-width="2"/><path d="M180 124Q200 118 220 124" stroke="#b78a35" stroke-width="2" fill="none"/>',
    '<rect x="272" y="8" width="120" height="140" fill="#dcebc8"/><path d="M272 108H392V148H272Z" fill="#9bbf6a"/>' +
      '<g transform="translate(288,56)"><ellipse cx="34" cy="26" rx="34" ry="19" fill="#efe0cc" stroke="' + ink + '" stroke-width="2"/><circle cx="72" cy="18" r="11" fill="#efe0cc" stroke="' + ink + '" stroke-width="2"/><path d="M10 40V62M24 42V64M48 42V64M60 40V62" stroke="' + ink + '" stroke-width="4" stroke-linecap="round"/><path d="M20 20Q34 12 48 22" stroke="#c8a888" stroke-width="3" fill="none"/></g>'
  ];
  const labels = [["Tombs beside", "the pyramids"], ["Jars for bread", "and beer"], ["Meat sent in", "from farms"]];
  scenes.forEach(function (sc, i) {
    const x = 8 + i * 132;
    o += '<g data-seq="' + i + '/3" data-rise="14" data-ms="900"><g clip-path="url(#ev' + i + ')">' + sc + '</g><rect x="' + x + '" y="8" width="120" height="140" rx="12" fill="none" stroke="' + ink + '" stroke-width="2.4"/><text class="svgt" x="' + (x + 60) + '" y="168" text-anchor="middle" style="font-size:14px">' + labels[i][0] + '</text><text class="svgt" x="' + (x + 60) + '" y="186" text-anchor="middle" style="font-size:14px">' + labels[i][1] + "</text></g>";
  });
  return o + "</svg>";
}

function societyPyramidSVG(hi) {
  const ink = "#1d2b3a";
  const layers = [["Pharaoh", "#f0b429"], ["Vizier, governors", "#2f9a82"], ["Priests, scribes", "#6fb9a4"], ["Craftspeople", "#a8d4c4"], ["Farmers", "#d4eadf"]];
  const bg = kid();
  let o = '<svg viewBox="0 0 400 210" role="img" aria-label="Egyptian society as a pyramid"><defs>' + kGrad(bg, [[0, "#e6f0fa"], [1, "#fbf6e0"]]) + '</defs><rect width="400" height="210" rx="8" fill="url(#' + bg + ')"/><path d="M0 178H400V210H0Z" fill="#e0c88a"/>';
  const top = 12, h = 31, cx = 130, halfBase = 112;
  layers.forEach(function (l, i) {
    const y0 = top + i * h, y1 = y0 + h - 2, w0 = (i * h) / (layers.length * h) * halfBase, w1 = ((i + 1) * h - 2) / (layers.length * h) * halfBase;
    const on = hi === undefined || hi === -1 || hi === i;
    o += '<g data-seq="' + i + '/5" data-rise="14" data-ms="900"><path d="M' + (cx - w0) + " " + y0 + "L" + (cx + w0) + " " + y0 + "L" + (cx + w1) + " " + y1 + "L" + (cx - w1) + " " + y1 + 'Z" fill="' + l[1] + '" stroke="' + ink + '" stroke-width="2.2" stroke-linejoin="round" opacity="' + (on ? 1 : 0.35) + '"/>' +
      '<path d="M' + (cx + w0 + 6) + " " + (y0 + h / 2) + "H262" + '" stroke="' + ink + '" stroke-width="1.2" stroke-dasharray="3 4" opacity="' + (on ? 0.7 : 0.25) + '"/>' +
      '<text class="svgt" x="268" y="' + (y0 + h / 2 + 5) + '" style="font-size:15px;opacity:' + (on ? 1 : 0.4) + '">' + l[0] + "</text></g>";
  });
  // emblems appear with their own layer
  o += '<g data-seq="0/5" data-rise="14" data-ms="900">' + '<path d="M122 24L126 14L130 22L134 14L138 24Z" fill="#fbfbf4" stroke="' + ink + '" stroke-width="1.4"/>' + '</g>';
  o += '<g data-seq="1/5" data-rise="14" data-ms="900">' + '<rect x="118" y="52" width="24" height="6" rx="3" fill="#fbfbf4" stroke="' + ink + '" stroke-width="1.4"/>' + '</g>';
  o += '<g data-seq="2/5" data-rise="14" data-ms="900">' + '<rect x="112" y="84" width="36" height="9" rx="4" fill="#fbfbf4" stroke="' + ink + '" stroke-width="1.4"/><path d="M115 88H145" stroke="' + ink + '" stroke-width="1"/>' + '</g>';
  o += '<g data-seq="3/5" data-rise="14" data-ms="900">' + '<path d="M104 118L112 112L120 118L128 112L136 118L144 112L152 118" stroke="' + ink + '" stroke-width="1.6" fill="none"/>' + '</g>';
  o += kTree(60, 170, 0.7, "olive") + '<path d="M70 168Q130 150 190 168" stroke="#4f9a3a" stroke-width="3" fill="none"/><text class="svgt" x="130" y="196" text-anchor="middle" style="font-size:12px">A simple picture. Real life had more layers.</text>';
  return o + "</svg>";
}
