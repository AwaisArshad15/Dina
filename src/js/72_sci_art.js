// Pictures for the changing state and water cycle science topics.

function stateChangeSVG(hi, cap) {
  const on = function (k) { return hi === k || hi === "all"; };
  const box = function (x, label, fill) {
    return '<rect x="' + x + '" y="84" width="80" height="52" rx="10" fill="' + fill + '" stroke="' + INK + '" stroke-width="2.5"/>' + txt(x + 40, 116, label, 17);
  };
  const arrow = function (x1, x2, y, label, hot, k, ly) {
    const col = on(k) ? (hot ? "#c8432f" : "#2f5fd0") : "#b6b6b6";
    const d = x2 > x1 ? 1 : -1;
    return '<path d="M' + x1 + " " + y + "H" + x2 + '" stroke="' + col + '" stroke-width="4" stroke-linecap="round"/><path d="M' + x2 + " " + y + "l" + (-9 * d) + " -7M" + x2 + " " + y + "l" + (-9 * d) + ' 7" stroke="' + col + '" stroke-width="4" stroke-linecap="round"/>' +
      txt((x1 + x2) / 2, ly, label, 13, "middle", ";fill:" + col);
  };
  return svgOpen(cap, "#eaf1fb") + box(18, "Solid", "#d9d2bd") + box(160, "Liquid", "#a9d4f0") + box(302, "Gas", "#e8eef2") +
    arrow(100, 158, 100, "melting", true, "melt", 74) + arrow(158, 100, 120, "freezing", false, "freeze", 156) +
    arrow(242, 300, 100, "evaporation", true, "evap", 74) + arrow(300, 242, 120, "condensation", false, "cond", 156) +
    txt(200, 176, on("all") ? "Heating goes right. Cooling goes left." : "", 14) + svgTitle(cap);
}

function thermoSVG(t, cap, label) {
  // t in degrees C from -10 to 110
  const top = 44, bot = 176;
  const y = bot - (Math.max(-10, Math.min(110, t)) + 10) / 120 * (bot - top);
  let o = svgOpen(cap, "#eaf1fb") + '<rect x="176" y="40" width="22" height="146" rx="11" fill="#fbfbf4" stroke="' + INK + '" stroke-width="2.5"/>' +
    '<circle cx="187" cy="188" r="14" fill="#c8432f" stroke="' + INK + '" stroke-width="2.5"/>' +
    '<rect x="182" y="' + y + '" width="10" height="' + (188 - y) + '" fill="#c8432f"/>';
  [[0, "0°C"], [100, "100°C"]].forEach(function (m) {
    const ym = bot - (m[0] + 10) / 120 * (bot - top);
    o += '<path d="M200 ' + ym + 'H214" stroke="' + INK + '" stroke-width="2.5"/>' + txt(220, ym + 5, m[1], 15, "start");
  });
  if (label) o += txt(90, 112, label, 16);
  return o + svgTitle(cap);
}

function waterCycleSVG(hi, cap) {
  const c = function (k, base) { return hi === k || hi === "all" ? base : "#b9c4cc"; };
  let o = svgOpen(cap, "#eaf6fd") + '<circle cx="350" cy="54" r="20" fill="#f0b429" stroke="' + INK + '" stroke-width="2.5"/>' +
    '<rect y="168" width="400" height="42" fill="#5fb3e6"/>' + txt(60, 196, "Sea", 14, "middle", ";fill:#fbfbf4") +
    '<path d="M240 110Q250 80 280 86Q300 62 330 84Q362 84 358 112Z" fill="' + c("cond", "#fbfbf4") + '" stroke="' + INK + '" stroke-width="2.5"/>';
  o += '<path d="M120 164V100" stroke="' + c("evap", "#c8432f") + '" stroke-width="4" stroke-dasharray="6 6" stroke-linecap="round"/><path d="M112 110L120 98L128 110" fill="none" stroke="' + c("evap", "#c8432f") + '" stroke-width="4"/>' +
    txt(124, 146, "evaporation", 13, "start", ";fill:" + c("evap", "#c8432f"));
  o += txt(300, 54, "condensation", 13, "middle", ";fill:" + c("cond", "#2f5fd0"));
  for (let k = 0; k < 4; k++) o += '<path d="M' + (276 + k * 22) + ' 120V150" stroke="' + c("prec", "#2f5fd0") + '" stroke-width="3" stroke-dasharray="4 5"/>';
  o += txt(312, 164, "precipitation", 13, "middle", ";fill:" + c("prec", "#2f5fd0"));
  return o + svgTitle(cap);
}
