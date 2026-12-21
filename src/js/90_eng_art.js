// English slides: a small illustrated scene above the word tiles, ruled paper, and the hoopoe guide.

function engVignette(text) {
  const t = text.toLowerCase(), g = kid();
  let o = '<defs>' + kGrad(g, [[0, "#bfe0f4"], [1, "#f6ecd0"]]) + '</defs><rect x="76" y="34" width="304" height="66" rx="10" fill="url(#' + g + ')" stroke="#1d2b3a" stroke-width="1.8"/><clipPath id="vc"><rect x="76" y="34" width="304" height="66" rx="10"/></clipPath><g clip-path="url(#vc)">';
  const ground = function (c) { return '<path d="M20 84Q120 76 200 84T380 82V100H20Z" fill="' + (c || "#8fbf6a") + '"/>'; };
  if (/door|opened|suddenly/.test(t) && !/bell|distance/.test(t)) {
    o += ground("#c9b27a") + '<rect x="150" y="44" width="100" height="56" fill="#d49a68" stroke="#1d2b3a" stroke-width="2"/><path d="M144 44L200 28L256 44Z" fill="#b5553a" stroke="#1d2b3a" stroke-width="2"/><rect x="184" y="58" width="32" height="42" fill="#fff3b0"/><path d="M184 58L200 62V100L184 100Z" fill="#8a4a2a" stroke="#1d2b3a" stroke-width="1.6"/><g class="kglow"><path d="M216 70L280 56M216 100L290 100" stroke="#ffe27a" stroke-width="3" opacity=".6"/></g>' + kTree(100, 96, 0.8) + kTree(300, 96, 0.8);
  } else if (/bell|distance/.test(t)) {
    o += kHills(80, 4, 0.6, "#8fa6c8") + ground("#7fae5a") + '<rect x="270" y="46" width="20" height="40" fill="#e3d2ac" stroke="#1d2b3a" stroke-width="1.8"/><path d="M266 46L280 30L294 46Z" fill="#8a4a2a" stroke="#1d2b3a" stroke-width="1.8"/><path d="M276 56q4 -8 8 0v6h-8Z" fill="#f0b429" stroke="#1d2b3a" stroke-width="1.2"/><g class="kglow"><path d="M246 52q-8 10 0 20M236 46q-14 16 0 32" stroke="#2f5fd0" stroke-width="2" fill="none"/></g>' + kFigure(80, 98, 0.46, { robe: "#f2ead6", trim: "#2f5fd0" });
  } else if (/mountain|eagle|soared/.test(t)) {
    o += '<path d="M20 100L110 40L160 76L220 34L300 100Z" fill="#8a909a" stroke="#1d2b3a" stroke-width="1.8"/><path d="M110 40L98 54L112 50L124 58ZM220 34L206 50L222 46L236 56Z" fill="#fff"/><g class="kdrift"><path d="M300 52q12 -12 24 0q12 -12 24 0" stroke="#3a2b25" stroke-width="3.4" fill="none" stroke-linecap="round"/></g>';
  } else if (/castle|visited|monday/.test(t)) {
    o += ground("#7fae5a") + '<rect x="140" y="52" width="120" height="48" fill="#cfc6b0" stroke="#1d2b3a" stroke-width="2"/>' + [140, 176, 212, 248].map(function (x) { return '<rect x="' + x + '" y="44" width="12" height="10" fill="#cfc6b0" stroke="#1d2b3a" stroke-width="1.4"/>'; }).join("") + '<rect x="120" y="38" width="28" height="62" fill="#bdb49c" stroke="#1d2b3a" stroke-width="2"/><rect x="252" y="38" width="28" height="62" fill="#bdb49c" stroke="#1d2b3a" stroke-width="2"/><path d="M118 38L134 22L150 38ZM250 38L266 22L282 38Z" fill="#b3342a" stroke="#1d2b3a" stroke-width="1.6"/><path d="M188 100V78Q200 66 212 78V100Z" fill="#5a3a22"/><path d="M134 22V10L146 14L134 18" fill="#c8432f"/>';
  } else if (/garden|robin|sang/.test(t)) {
    o += ground("#7fae5a") + [60, 100, 300, 340].map(function (x, i) { return '<path d="M' + x + ' 96V76" stroke="#3f7a32" stroke-width="2"/><circle cx="' + x + '" cy="72" r="6" fill="' + ["#e86f9a", "#f6c944", "#c8432f", "#fff"][i] + '" stroke="#1d2b3a" stroke-width="1.2"/>'; }).join("") + '<g transform="translate(200,70)"><ellipse rx="16" ry="12" fill="#8a6a4a" stroke="#1d2b3a" stroke-width="1.6"/><ellipse cx="6" cy="2" rx="9" ry="8" fill="#e8662a"/><circle cx="14" cy="-8" r="7" fill="#8a6a4a" stroke="#1d2b3a" stroke-width="1.4"/><path d="M20 -8L28 -6L20 -4Z" fill="#f0b429"/><circle cx="16" cy="-9" r="1.4" fill="#1d2b3a"/><path d="M-14 4L-28 10" stroke="#1d2b3a" stroke-width="2.4"/></g><g class="kdrift"><path d="M236 52q4 -8 8 0M252 44q4 -8 8 0" stroke="#1d2b3a" stroke-width="2" fill="none"/></g>';
  } else if (/morning|flew|early|yesterday|park|went/.test(t)) {
    o += kHills(86, 4, 1, "#8fbf6a") + '<g class="kglow"><circle cx="300" cy="86" r="18" fill="#f6c944" opacity=".5"/><circle cx="300" cy="86" r="10" fill="#f08a2a"/></g>' + kTree(90, 98, 0.8) + kTree(130, 98, 0.65) + '<rect x="180" y="82" width="46" height="5" fill="#8a4a2a" stroke="#1d2b3a" stroke-width="1.2"/><path d="M184 87V96M222 87V96" stroke="#1d2b3a" stroke-width="2"/>' + kFigure(250, 98, 0.46, { robe: "#c8761f", trim: "#f2ead6" });
  } else {
    o += '<rect x="130" y="62" width="60" height="38" fill="#e8f4fb" stroke="#1d2b3a" stroke-width="2"/><rect x="200" y="56" width="70" height="44" fill="#ecd9f2" stroke="#1d2b3a" stroke-width="2"/><path d="M146 74H174M146 84H168M214 70H254M214 80H248M214 90H240" stroke="#1d2b3a" stroke-width="2" opacity=".6"/><g transform="translate(300,80) rotate(-35)"><rect x="-4" y="-30" width="8" height="40" fill="#f0b429" stroke="#1d2b3a" stroke-width="1.6"/><path d="M-4 10L0 18L4 10Z" fill="#e8c48a" stroke="#1d2b3a" stroke-width="1.2"/></g>';
  }
  return o + "</g>";
}

function sentenceSVG(parts, cap, line2, extra) {
  function row(ps, y) {
    let total = 0;
    const ws = ps.map(function (p) { const w = Math.max(18, p.t.length * 10 + 14); total += w + 6; return w; });
    const k = Math.min(1, 372 / (total - 6));
    let x = (400 - (total - 6)) / 2, o = '<g transform="translate(200,' + (y + 17) + ") scale(" + k.toFixed(3) + ") translate(-200," + -(y + 17) + ')">';
    ps.forEach(function (p, i) {
      const fill = p.k === "adv" ? "#ecd9f2" : p.k === "comma" ? "#f0b429" : "#fbfbf4";
      o += '<rect x="' + x + '" y="' + (y + 3) + '" width="' + ws[i] + '" height="34" rx="7" fill="#1d2b3a" opacity=".16"/><rect x="' + x + '" y="' + y + '" width="' + ws[i] + '" height="34" rx="7" fill="' + fill + '" stroke="' + INK + '" stroke-width="2"/>' +
        '<text class="svgt" x="' + (x + ws[i] / 2) + '" y="' + (y + 23) + '" text-anchor="middle" style="font-size:17px">' + esc(p.t) + "</text>";
      x += ws[i] + 6;
    });
    return o + "</g>";
  }
  const all = parts.concat(line2 || []).map(function (p) { return p.t; }).join(" ");
  const bg = kid();
  let o = '<svg viewBox="0 0 400 210" role="img" aria-label="' + esc(cap) + '"><defs>' + kGrad(bg, [[0, "#f6f0f8"], [1, "#efe6f4"]]) + '</defs><rect width="400" height="210" rx="8" fill="url(#' + bg + ')"/>' +
    '<path d="M0 118H400M0 160H400M0 196H400" stroke="#c9b7d6" stroke-width="1" opacity=".5"/><path d="M34 0V210" stroke="#e8a0a0" stroke-width="1.2" opacity=".5"/>' + engVignette(extra || all);
  o += row(parts, line2 ? 108 : 122);
  if (line2) o += row(line2, 150);
  const guide = guideSVG().replace('<svg class="hoop"', '<svg x="8" y="46" width="64" height="50"');
  const cw = Math.min(380, cap.length * 8.4 + 28);
  return o + guide + '<rect x="' + (200 - cw / 2) + '" y="4" width="' + cw + '" height="26" rx="13" fill="#fbfbf4" opacity=".92" stroke="#1d2b3a" stroke-width="1.5"/><text class="svgt" x="200" y="22" text-anchor="middle" style="font-size:15px">' + esc(cap) + "</text></svg>";
}

function wordSVG(prefix, root, cap, meaning) {
  const parts = [{ t: prefix, k: "adv" }, { t: root }];
  const bg = kid();
  let o = '<svg viewBox="0 0 400 210" role="img" aria-label="' + esc(cap) + '"><defs>' + kGrad(bg, [[0, "#f6f0f8"], [1, "#efe6f4"]]) + '</defs><rect width="400" height="210" rx="8" fill="url(#' + bg + ')"/>' +
    '<path d="M0 190H400" stroke="#c9b7d6" stroke-width="1" opacity=".5"/>';
  const wp = Math.max(70, prefix.length * 16 + 36), wr = Math.max(90, root.length * 16 + 36), total = wp + wr + 14, x0 = 200 - total / 2;
  o += '<ellipse cx="200" cy="150" rx="' + (total / 2 + 10) + '" ry="8" fill="#000" opacity=".1"/>' +
    '<path d="M' + x0 + " 62H" + (x0 + wp) + "V84q12 4 12 12t-12 12V130H" + x0 + 'Z" fill="#ecd9f2" stroke="#1d2b3a" stroke-width="2.4" stroke-linejoin="round"/>' +
    '<path d="M' + (x0 + wp + 14) + " 62H" + (x0 + total) + "V130H" + (x0 + wp + 14) + 'V108q-12 -4 -12 -12t12 -12Z" fill="#fbfbf4" stroke="#1d2b3a" stroke-width="2.4" stroke-linejoin="round"/>' +
    '<text class="svgt" x="' + (x0 + wp / 2 - 2) + '" y="106" text-anchor="middle" style="font-size:26px">' + esc(prefix) + '</text><text class="svgt" x="' + (x0 + wp + 14 + wr / 2) + '" y="106" text-anchor="middle" style="font-size:26px">' + esc(root) + "</text>" +
    '<g class="kglow"><path d="M' + (x0 + wp + 6) + ' 52l3 -8l3 8l8 3l-8 3l-3 8l-3 -8l-8 -3Z" fill="#f6d65a" stroke="#1d2b3a" stroke-width="1"/></g>';
  if (meaning) o += '<rect x="60" y="148" width="280" height="30" rx="15" fill="#fbfbf4" opacity=".95" stroke="#1d2b3a" stroke-width="1.6"/><text class="svgt" x="200" y="168" text-anchor="middle" style="font-size:15px">' + esc(meaning) + "</text>";
  const guide = guideSVG().replace('<svg class="hoop"', '<svg x="8" y="150" width="62" height="48"');
  const cw = Math.min(380, cap.length * 8.4 + 28);
  return o + guide + '<rect x="' + (200 - cw / 2) + '" y="6" width="' + cw + '" height="26" rx="13" fill="#fbfbf4" opacity=".92" stroke="#1d2b3a" stroke-width="1.5"/><text class="svgt" x="200" y="24" text-anchor="middle" style="font-size:15px">' + esc(cap) + "</text></svg>";
}
