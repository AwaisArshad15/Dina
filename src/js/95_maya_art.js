// Maya numbers on a carved stone tablet, with place values shown.

function numberPicSVG(items, cap) {
  const ink = "#1d2b3a", bg = kid(), st = kid();
  let o = '<svg viewBox="0 0 400 210" role="img" aria-label="' + esc(cap) + '"><defs>' + kGrad(bg, [[0, "#f6ecd0"], [1, "#e8d9ab"]]) + kGrad(st, [[0, "#cdbf9a"], [1, "#a89870"]]) + '</defs><rect width="400" height="210" rx="8" fill="url(#' + bg + ')"/>';
  const place = items.length === 1 && items[0].d.length === 2;
  if (place) {
    const it = items[0], hi = it.d[0], lo = it.d[1];
    o += '<rect x="120" y="14" width="160" height="182" rx="16" fill="url(#' + st + ')" stroke="' + ink + '" stroke-width="2.4"/><path d="M120 104H280" stroke="' + ink + '" stroke-width="2" stroke-dasharray="5 5"/>';
    o += mayaGlyph(hi, 200, 104 - 14 - mayaGlyphH(hi) + 2) + mayaGlyph(lo, 200, 112 + (84 - mayaGlyphH(lo)) / 2 - 2);
    o += '<rect x="6" y="34" width="110" height="50" rx="12" fill="#fbfbf4" stroke="' + ink + '" stroke-width="2"/><text class="svgt" x="61" y="56" text-anchor="middle" style="font-size:13px">Top place</text><text class="svgt" x="61" y="74" text-anchor="middle" style="font-size:13px">counts twenties</text>';
    o += '<rect x="6" y="122" width="110" height="50" rx="12" fill="#fbfbf4" stroke="' + ink + '" stroke-width="2"/><text class="svgt" x="61" y="144" text-anchor="middle" style="font-size:13px">Bottom place</text><text class="svgt" x="61" y="162" text-anchor="middle" style="font-size:13px">counts ones</text>';
    if (it.label) o += '<text class="svgt" x="292" y="62" style="font-size:18px">' + hi + " × 20 = " + hi * 20 + '</text><text class="svgt" x="292" y="152" style="font-size:18px">' + lo + " × 1 = " + lo + "</text>";
    if (it.label) o += '<rect x="288" y="84" width="104" height="34" rx="17" fill="#f0b429" stroke="' + ink + '" stroke-width="2"/><text class="svgt" x="340" y="108" text-anchor="middle" style="font-size:19px">Total ' + it.label + "</text>";
    return o + "</svg>";
  }
  const cw = 400 / items.length;
  items.forEach(function (it, i) {
    const cx = cw * i + cw / 2, w = Math.min(cw - 24, 124);
    o += '<rect x="' + (cx - w / 2) + '" y="16" width="' + w + '" height="130" rx="14" fill="url(#' + st + ')" stroke="' + ink + '" stroke-width="2.4"/>';
    let tot = 0;
    it.d.forEach(function (dg) { tot += mayaGlyphH(dg) + 10; });
    let y = 16 + (130 - (tot - 10)) / 2;
    it.d.forEach(function (dg) { o += mayaGlyph(dg, cx, y); y += mayaGlyphH(dg) + 10; });
    if (it.label) o += '<rect x="' + (cx - 28) + '" y="156" width="56" height="34" rx="17" fill="#f0b429" stroke="' + ink + '" stroke-width="2"/><text class="svgt" x="' + cx + '" y="180" text-anchor="middle" style="font-size:22px">' + esc(it.label) + "</text>";
    if (it.sub) o += '<text class="svgt" x="' + cx + '" y="204" text-anchor="middle" style="font-size:15px">' + esc(it.sub) + "</text>";
  });
  return o + "</svg>";
}
