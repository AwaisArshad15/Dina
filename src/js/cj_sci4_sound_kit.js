// Science Year 4 sound kit: vibrating objects, sound travelling, big and small vibrations, high and low pitch. Prefix gs.
// Only function declarations and literals at load time.

function gsWave(x0, x1, y, amp, cycles, col, sw) {
  let d = "M" + x0 + "," + y;
  const n = Math.max(24, cycles * 16);
  for (let i = 1; i <= n; i++) {
    const t = i / n;
    d += " L" + (x0 + (x1 - x0) * t).toFixed(1) + "," + (y - amp * Math.sin(t * cycles * 2 * Math.PI)).toFixed(1);
  }
  return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + (sw || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>';
}

function gsArcs(cx, cy, n, r0, step, col) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const r = r0 + i * step;
    s += '<g data-seq="' + i + "/" + n + '" data-rise="0" data-ms="380"><path d="M' + (cx + r * 0.78) + "," + (cy - r * 0.62) + " A" + r + "," + r + " 0 0 1 " + (cx + r * 0.78) + "," + (cy + r * 0.62) + '" fill="none" stroke="' + col + '" stroke-width="3" stroke-linecap="round" opacity="' + (1 - i * 0.18).toFixed(2) + '"/></g>';
  }
  return s;
}

function gsEar(x, y) {
  return '<path d="M' + x + "," + (y - 20) + " C" + (x + 26) + "," + (y - 26) + " " + (x + 30) + "," + (y + 6) + " " + (x + 12) + "," + (y + 12) + " C" + (x + 6) + "," + (y + 16) + " " + (x + 8) + "," + (y + 26) + " " + (x - 2) + "," + (y + 28) +
    '" fill="#f3d9bd" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/><path d="M' + (x + 6) + "," + (y - 8) + " C" + (x + 16) + "," + (y - 10) + " " + (x + 16) + "," + (y + 2) + " " + (x + 8) + "," + (y + 4) + '" fill="none" stroke="' + INK + '" stroke-width="1.4"/>';
}

function gsSpeaker(x, y) {
  return '<rect x="' + (x - 20) + '" y="' + (y - 26) + '" width="40" height="52" rx="6" fill="#4a5568" stroke="' + INK + '" stroke-width="2"/><circle cx="' + x + '" cy="' + (y + 6) + '" r="13" fill="#2d3748" stroke="' + INK + '" stroke-width="1.5"/><circle cx="' + x + '" cy="' + (y + 6) + '" r="5" fill="#718096"/><circle cx="' + x + '" cy="' + (y - 14) + '" r="4" fill="#718096"/>';
}

// kind: ruler | drum | travel | space | cups | amp | pitch | pair
function gsSnd(cap, kind, a, b) {
  let s = tpBg(cap, "#eaf1f6", "#e6eadf");
  if (kind === "ruler") {
    s += '<rect x="60" y="150" width="200" height="14" rx="2" fill="#b98a55" stroke="' + INK + '" stroke-width="2"/>';
    s += '<rect x="60" y="164" width="12" height="44" fill="#a07744" stroke="' + INK + '" stroke-width="1.5"/>';
    s += '<g data-seq="0/2" data-rise="0" data-ms="500"><path d="M80,146 L250,146" stroke="#8b96a3" stroke-width="10" stroke-linecap="round" opacity=".35"/></g>';
    s += '<path d="M72,140 L250,112" stroke="#8b96a3" stroke-width="9" stroke-linecap="round" opacity=".35"/><path d="M72,140 L250,168" stroke="#8b96a3" stroke-width="9" stroke-linecap="round" opacity=".35"/>';
    s += '<path d="M72,140 L250,140" stroke="#d9a21c" stroke-width="9" stroke-linecap="round"/>';
    s += '<g data-seq="1/2" data-rise="0" data-ms="500"><path d="M262,112 L262,168 M256,120 L262,112 L268,120 M256,160 L262,168 L268,160" fill="none" stroke="' + INK + '" stroke-width="2.5" stroke-linecap="round"/><text class="svgt" x="262" y="190" text-anchor="middle" style="font-size:11px">' + (a || "vibrates") + "</text></g>";
    if (b) s += gsArcs(282, 140, 3, 16, 14, "#2f5fd0");
  } else if (kind === "drum") {
    s += '<ellipse cx="150" cy="140" rx="70" ry="16" fill="#f4efe2" stroke="' + INK + '" stroke-width="2"/>';
    s += '<path d="M80,140 L80,186 Q150,212 220,186 L220,140" fill="#c9503f" stroke="' + INK + '" stroke-width="2"/>';
    s += '<g data-seq="0/2" data-rise="0" data-ms="500"><path d="M96,134 Q150,120 204,134 M100,142 Q150,160 200,142" fill="none" stroke="#8b96a3" stroke-width="2.5"/></g>';
    s += '<path d="M240,84 L190,122" stroke="#a07744" stroke-width="6" stroke-linecap="round"/><circle cx="188" cy="124" r="6" fill="#d9a21c" stroke="' + INK + '" stroke-width="1.5"/>';
    s += '<g data-seq="1/2" data-rise="0" data-ms="500">' + gsArcs(228, 144, 3, 18, 14, "#2f5fd0") + "</g>";
  } else if (kind === "travel" || kind === "space") {
    const air = kind === "travel";
    s += '<rect x="20" y="70" width="360" height="120" rx="14" fill="' + (air ? (b || "#dbe9f6") : "#1d2440") + '" opacity="' + (air ? ".7" : ".92") + '"/>';
    if (!air) {
      for (let i = 0; i < 14; i++) s += '<circle cx="' + (40 + (i * 53) % 330) + '" cy="' + (80 + (i * 37) % 100) + '" r="1.4" fill="#fff" opacity=".7"/>';
    }
    s += gsSpeaker(60, 130) + gsEar(330, 120);
    if (air) s += gsArcs(86, 130, 4, 22, 22, "#2f5fd0");
    s += '<text class="svgt" x="200" y="204" text-anchor="middle" style="font-size:12px">' + (a || (air ? "air" : "no air, no medium")) + "</text>";
    if (!air) s += '<g data-seq="0/1" data-rise="0" data-ms="500"><path d="M100,118 L130,142 M130,118 L100,142" stroke="#ffb3b3" stroke-width="3" stroke-linecap="round"/></g>';
  } else if (kind === "cups") {
    s += '<path d="M104,126 L296,126" stroke="' + INK + '" stroke-width="2.5" fill="none"/>';
    [[84, 0], [316, 1]].forEach(function (c) {
      s += '<path d="M' + (c[0] - 24) + "," + 98 + " L" + (c[0] + 24) + "," + 98 + " L" + (c[0] + 16) + "," + 150 + " L" + (c[0] - 16) + "," + 150 + ' Z" fill="#f4efe2" stroke="' + INK + '" stroke-width="2"/><ellipse cx="' + c[0] + '" cy="98" rx="24" ry="5" fill="#e0d9c6" stroke="' + INK + '" stroke-width="1.5"/>';
    });
    s += '<g data-seq="0/2" data-rise="0" data-ms="600">' + gsWave(110, 290, 126, 4, 6, "#d9a21c", 2.5) + "</g>";
    s += '<text class="svgt" x="200" y="176" text-anchor="middle" style="font-size:12px">taut string</text>';
    s += '<g data-seq="1/2" data-rise="0" data-ms="500"><text class="svgt" x="200" y="196" text-anchor="middle" style="font-size:11px">' + (a || "vibrations pass along the string") + "</text></g>";
  } else if (kind === "amp") {
    const big = a !== "small";
    s += '<rect x="20" y="64" width="360" height="130" rx="12" fill="#fbfbf4" opacity=".8"/>';
    s += '<g data-seq="0/1" data-rise="0" data-ms="700">' + gsWave(34, 366, 128, big ? 46 : 12, 4, big ? "#c8501f" : "#2f5fd0", 3.5) + "</g>";
    s += '<text class="svgt" x="200" y="186" text-anchor="middle" style="font-size:12px">' + (big ? "large vibrations" : "small vibrations") + "</text>";
  } else if (kind === "pitch") {
    const hi = a !== "low";
    s += '<rect x="20" y="64" width="360" height="130" rx="12" fill="#fbfbf4" opacity=".8"/>';
    s += '<g data-seq="0/1" data-rise="0" data-ms="700">' + gsWave(34, 366, 128, 28, hi ? 12 : 3, hi ? "#8a4a9e" : "#17856b", 3) + "</g>";
    s += '<text class="svgt" x="200" y="186" text-anchor="middle" style="font-size:12px">' + (hi ? "high pitch" : "low pitch") + "</text>";
  } else if (kind === "pair") {
    s += '<rect x="20" y="62" width="360" height="62" rx="10" fill="#fbfbf4" opacity=".8"/><rect x="20" y="130" width="360" height="62" rx="10" fill="#fbfbf4" opacity=".8"/>';
    s += '<g data-seq="0/2" data-rise="0" data-ms="600">' + gsWave(34, 366, 104, a === "vol" ? 18 : 16, a === "vol" ? 4 : 3, "#c8501f", 3) + "</g>";
    s += '<g data-seq="1/2" data-rise="0" data-ms="600">' + gsWave(34, 366, 172, a === "vol" ? 6 : 16, a === "vol" ? 4 : 11, "#2f5fd0", 3) + "</g>";
    s += '<text class="svgt" x="30" y="75" style="font-size:11px">' + (a === "vol" ? "louder" : "lower pitch") + '</text><text class="svgt" x="30" y="142" style="font-size:11px">' + (a === "vol" ? "quieter" : "higher pitch") + "</text>";
  }
  return s + kCap(cap);
}
