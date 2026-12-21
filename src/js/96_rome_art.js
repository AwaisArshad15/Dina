// Rome: the three stages as a scene strip on a timeline.

function romeStagesSVG(hi, cap) {
  const ink = "#1d2b3a", bg = kid();
  const st = [["Kingdom", "753 to 509 BC", "#c8761f"], ["Republic", "509 to 27 BC", "#2f9a82"], ["Empire", "27 BC to AD 476", "#8a4a9e"]];
  let o = kScene(cap, "#bfe0f4", "#f6ecc6") + kDefs(kGrad(bg, [[0, "#b9c97a"], [1, "#86a85a"]]));
  const scene = function (i) {
    if (i === 0) return '<path d="M0 100Q40 62 80 100V120H0Z" fill="#a8c486" stroke="' + ink + '" stroke-width="1.6"/><path d="M26 86L40 70L54 86Z" fill="#b98a52" stroke="' + ink + '" stroke-width="1.6"/><rect x="31" y="86" width="18" height="14" fill="#d49a68" stroke="' + ink + '" stroke-width="1.6"/>' + kFigure(66, 116, 0.42, { robe: "#8a2a2a", trim: "#f0b429" }) + '<path d="M62 78L65 70L68 76L71 70L74 78Z" fill="#f0b429" stroke="' + ink + '" stroke-width="1"/>';
    if (i === 1) return '<rect x="14" y="92" width="92" height="8" fill="#e4dfd0" stroke="' + ink + '" stroke-width="1.6"/>' + [22, 40, 58, 76, 94].map(function (x) { return '<rect x="' + (x - 4) + '" y="56" width="8" height="36" fill="#f2ead6" stroke="' + ink + '" stroke-width="1.4"/>'; }).join("") + '<path d="M10 56L60 38L110 56Z" fill="#e4dfd0" stroke="' + ink + '" stroke-width="1.6"/>' + kFigure(36, 120, 0.4, { robe: "#f2ead6", trim: "#8a2a2a" }) + kFigure(62, 122, 0.4, { robe: "#f2ead6", trim: "#8a2a2a", dir: -1 }) + kFigure(88, 120, 0.4, { robe: "#f2ead6", trim: "#8a2a2a" });
    return '<rect x="10" y="62" width="100" height="48" fill="#d7b98a" stroke="' + ink + '" stroke-width="1.6"/>' + [20, 36, 52, 68, 84, 100].map(function (x) { return '<path d="M' + (x - 5) + " 110V80Q" + x + " 68 " + (x + 5) + ' 80V110Z" fill="#8a7050"/>'; }).join("") + '<path d="M10 62H110" stroke="' + ink + '" stroke-width="3"/>' + kFigure(60, 56, 0.34, { robe: "#8a2a6a", trim: "#f0b429" }) + '<path d="M54 40L58 32L62 38L66 32L70 40Z" fill="#f0b429" stroke="' + ink + '" stroke-width="1"/>';
  };
  st.forEach(function (s, i) {
    const x = 12 + i * 130, on = hi === "all" || hi === i;
    o += '<g opacity="' + (on ? 1 : 0.45) + '"><clipPath id="rs' + i + '"><rect x="0" y="0" width="120" height="124" rx="12"/></clipPath><g transform="translate(' + x + ',40)" clip-path="url(#rs' + i + ')"><rect width="120" height="124" fill="#d6e8f2"/><rect y="100" width="120" height="30" fill="url(#' + bg + ')"/>' + scene(i) + '</g><rect x="' + x + '" y="40" width="120" height="124" rx="12" fill="none" stroke="' + (on && hi !== "all" ? "#f0b429" : ink) + '" stroke-width="' + (on && hi !== "all" ? 5 : 2.4) + '"/>' +
      '<rect x="' + x + '" y="170" width="120" height="30" rx="8" fill="' + s[2] + '" stroke="' + ink + '" stroke-width="2"/><text class="svgt" x="' + (x + 60) + '" y="183" text-anchor="middle" style="font-size:13px;fill:#fbfbf4">' + s[0] + '</text><text class="svgt" x="' + (x + 60) + '" y="196" text-anchor="middle" style="font-size:11px;fill:#fbfbf4">' + s[1] + "</text></g>";
  });
  return o + kCap(cap);
}
