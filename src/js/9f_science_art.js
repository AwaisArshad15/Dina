// Science: lava cooling to rock and a melting ice cube.

function lavaSVG(cap) {
  const ink = "#1d2b3a";
  let o = kScene(cap, "#8fb0d0", "#6b5a4a") + kHills(110, 5, 0.5, "#7a8a9a") + '<rect y="130" width="400" height="80" fill="#4a3f3a"/><path d="M0 130H400" stroke="' + ink + '" stroke-width="2"/>';
  o += '<path d="M130 130L180 54H220L270 130Z" fill="#5a4a42" stroke="' + ink + '" stroke-width="2.4"/><path d="M180 54Q200 40 220 54Z" fill="#f08a2a" stroke="' + ink + '" stroke-width="2"/>';
  o += '<path d="M196 56Q190 90 176 108Q150 132 120 150Q60 176 0 170V210H400V176Q330 170 290 150Q260 134 226 112Q210 92 204 56Z" fill="#f05a1a" stroke="' + ink + '" stroke-width="2.4"/>';
  o += '<path d="M0 170Q60 176 120 150Q150 132 176 108" stroke="#f0a030" stroke-width="5" fill="none"/>';
  o += '<path d="M0 176Q60 182 120 158L150 190L0 210Z" fill="#3a3330" stroke="' + ink + '" stroke-width="2"/><path d="M290 150Q330 170 400 176V210H320Z" fill="#3a3330" stroke="' + ink + '" stroke-width="2"/>';
  o += '<path d="M30 190l14 -8l12 8M338 196l12 -8l12 8" fill="#554a44" stroke="' + ink + '" stroke-width="1.4"/>';
  return o + pill(60, 150, "Cooled to solid rock", 12) + pill(300, 140, "Hot liquid lava", 12) + kCap(cap);
}

function iceCubeSVG(cap) {
  const ink = "#1d2b3a";
  let o = kScene(cap, "#bfe0f4", "#f6ecc6") + kSun(340, 48, 14) + '<rect y="130" width="400" height="80" fill="#c9a06a"/><path d="M0 130H400" stroke="' + ink + '" stroke-width="2"/>';
  o += '<ellipse cx="200" cy="170" rx="110" ry="22" fill="#fbfbf4" stroke="' + ink + '" stroke-width="2.4"/><ellipse cx="200" cy="172" rx="82" ry="14" fill="#9fd3ec" stroke="' + ink + '" stroke-width="1.6" opacity=".9"/>';
  o += '<path d="M168 168L174 118L226 112L236 164Z" fill="#cdeaf6" stroke="' + ink + '" stroke-width="2.4" opacity=".92"/><path d="M174 118L192 98L240 94L226 112Z" fill="#e6f5fb" stroke="' + ink + '" stroke-width="2.2"/><path d="M226 112L240 94L250 146L236 164Z" fill="#a8d4e8" stroke="' + ink + '" stroke-width="2.2"/><path d="M182 130L190 150" stroke="#fbfbf4" stroke-width="3" stroke-linecap="round"/>';
  [[182, 168], [226, 172]].forEach(function (d) { o += '<path d="M' + d[0] + " " + d[1] + "Q" + (d[0] - 5) + " " + (d[1] + 10) + " " + d[0] + " " + (d[1] + 12) + "Q" + (d[0] + 5) + " " + (d[1] + 10) + " " + d[0] + " " + d[1] + 'Z" fill="#6bb6dc" stroke="' + ink + '" stroke-width="1.4"/>'; });
  return o + pill(200, 70, "A melting ice cube", 12) + pill(110, 196, "Water, a liquid", 12) + pill(300, 196, "Ice, a solid", 12) + kCap(cap);
}
