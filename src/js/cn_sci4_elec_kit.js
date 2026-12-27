// Science Year 4 electricity kit: cells, wires, bulbs, buzzers, motors, switches, gaps, cables. Prefix gc.
// Only function declarations and literals at load time.

function gcWire(d) {
  return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>';
}

function gcCell(x, y) {
  return '<rect x="' + (x - 16) + '" y="' + y + '" width="32" height="40" rx="4" fill="#d9a21c" stroke="' + INK + '" stroke-width="2"/>' +
    '<rect x="' + (x - 7) + '" y="' + (y - 5) + '" width="14" height="6" rx="1.5" fill="#8b96a3" stroke="' + INK + '" stroke-width="1.5"/>' +
    '<text class="svgt" x="' + x + '" y="' + (y + 16) + '" text-anchor="middle" style="font-size:13px">+</text>' +
    '<text class="svgt" x="' + x + '" y="' + (y + 34) + '" text-anchor="middle" style="font-size:13px">-</text>';
}

// dev: bulb | buzzer | motor
function gcDev(x, y, dev, on) {
  let s = "";
  if (dev === "buzzer") {
    s += '<rect x="' + (x - 18) + '" y="' + (y - 14) + '" width="36" height="28" rx="6" fill="#4a5568" stroke="' + INK + '" stroke-width="2"/><circle cx="' + x + '" cy="' + y + '" r="6" fill="#718096"/>';
    if (on) s += '<g data-seq="0/1" data-rise="0" data-ms="500"><path d="M' + (x + 24) + "," + (y - 10) + " Q" + (x + 32) + "," + y + " " + (x + 24) + "," + (y + 10) + " M" + (x + 32) + "," + (y - 16) + " Q" + (x + 44) + "," + y + " " + (x + 32) + "," + (y + 16) + '" fill="none" stroke="#2f5fd0" stroke-width="3" stroke-linecap="round"/></g>';
  } else if (dev === "motor") {
    s += '<circle cx="' + x + '" cy="' + y + '" r="18" fill="#c9503f" stroke="' + INK + '" stroke-width="2"/><path d="M' + (x - 9) + "," + y + " L" + (x + 9) + "," + y + " M" + x + "," + (y - 9) + " L" + x + "," + (y + 9) + '" stroke="#fff" stroke-width="3" stroke-linecap="round"' + (on ? ' class="spin"' : "") + "/>";
    if (on) s += '<g data-seq="0/1" data-rise="0" data-ms="500"><path d="M' + (x + 24) + "," + (y - 8) + " Q" + (x + 34) + "," + y + " " + (x + 24) + "," + (y + 8) + '" fill="none" stroke="#c9503f" stroke-width="3" stroke-linecap="round"/></g>';
  } else {
    if (on) s += '<g data-seq="0/1" data-rise="0" data-ms="500"><circle cx="' + x + '" cy="' + y + '" r="32" fill="#ffe066" opacity=".45"/></g>';
    s += '<circle cx="' + x + '" cy="' + y + '" r="18" fill="' + (on ? "#ffe066" : "#f4f1e6") + '" stroke="' + INK + '" stroke-width="2"/><path d="M' + (x - 8) + "," + (y + 8) + " Q" + x + "," + (y - 14) + " " + (x + 8) + "," + (y + 8) + '" fill="none" stroke="' + INK + '" stroke-width="1.6"/>';
    s += '<rect x="' + (x - 9) + '" y="' + (y + 16) + '" width="18" height="8" rx="2" fill="#8b96a3" stroke="' + INK + '" stroke-width="1.5"/>';
  }
  return s;
}

// Loop with the cell on the left, the device on top, and a gap or switch position on the bottom wire.
// bottom: "wire" | "gap" | "open" | "closed" | "block"; blockLabel names the material in the gap.
function gcLoop(dev, on, bottom, blockLabel, sw) {
  let s = "";
  s += gcWire("M80,80 L80,112 M80,152 L80,190 L" + (bottom === "wire" ? "320" : "168") + ",190");
  if (bottom !== "wire") s += gcWire("M232,190 L320,190");
  s += gcWire("M320,190 L320,80 L218,80 M182,80 L80,80");
  s += gcCell(80, 112) + gcDev(200, 80, dev, on);
  if (bottom === "gap") {
    s += '<text class="svgt" x="200" y="207" text-anchor="middle" style="font-size:12px">a gap: electricity cannot flow</text>';
  } else if (bottom === "open") {
    s += '<circle cx="168" cy="190" r="5" fill="#fff" stroke="' + INK + '" stroke-width="2"/><circle cx="232" cy="190" r="5" fill="#fff" stroke="' + INK + '" stroke-width="2"/><path d="M168,190 L222,160" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>';
    s += '<text class="svgt" x="200" y="207" text-anchor="middle" style="font-size:12px">' + (sw || "switch open: a gap") + "</text>";
  } else if (bottom === "closed") {
    s += '<circle cx="168" cy="190" r="5" fill="#fff" stroke="' + INK + '" stroke-width="2"/><circle cx="232" cy="190" r="5" fill="#fff" stroke="' + INK + '" stroke-width="2"/><path d="M168,190 L232,190" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>';
    s += '<text class="svgt" x="200" y="207" text-anchor="middle" style="font-size:12px">' + (sw || "switch closed: no gap") + "</text>";
  } else if (bottom === "block") {
    s += '<rect x="168" y="176" width="64" height="28" rx="4" fill="#e6e0cf" stroke="' + INK + '" stroke-width="2"/><text class="svgt" x="200" y="195" text-anchor="middle" style="font-size:11px">' + (blockLabel || "material") + "</text>";
  }
  return s;
}

// kind: loop | samend | parts | switch | test | cable | appl | series
// loop: a = "on" | "off" (lit or not), b = device (bulb | buzzer | motor); bottom wire complete when "on".
function gcCir(cap, kind, a, b, c) {
  let s = tpBg(cap, "#f3efe0", "#e6eadf");
  if (kind === "loop") {
    const on = a === "on";
    s += gcLoop(b || "bulb", on, on ? "wire" : "gap");
    s += '<text class="svgt" x="200" y="58" text-anchor="middle" style="font-size:12px">' + (on ? "complete circuit" : "incomplete circuit") + "</text>";
  } else if (kind === "samend") {
    s += gcWire("M80,80 L80,112 M80,152 L80,190 L320,190 L320,80 L240,80 M160,80 L80,80");
    s += gcCell(80, 112) + gcDev(200, 80, "bulb", false);
    s += '<text class="svgt" x="200" y="58" text-anchor="middle" style="font-size:12px">' + (a || "both wires on the same end of the cell") + "</text>";
    s += '<text class="svgt" x="108" y="106" style="font-size:11px">wire</text>';
  } else if (kind === "parts") {
    const items = [["cell", 60], ["wire", 130], ["bulb", 200], ["buzzer", 270], ["motor", 340]];
    s += '<g data-seq="0/1" data-rise="0" data-ms="600">';
    s += gcCell(60, 100);
    s += gcWire("M104,120 Q116,100 130,120 T156,120");
    s += gcDev(200, 122, "bulb", false) + gcDev(270, 122, "buzzer", false) + gcDev(340, 122, "motor", false);
    s += "</g>";
    items.forEach(function (it) { s += '<text class="svgt" x="' + it[1] + '" y="188" text-anchor="middle" style="font-size:12px">' + it[0] + "</text>"; });
    s += '<text class="svgt" x="200" y="58" text-anchor="middle" style="font-size:12px">' + (a || "components of a circuit") + "</text>";
  } else if (kind === "switch") {
    const closed = a === "closed";
    s += gcLoop(b || "bulb", closed, closed ? "closed" : "open", "", c);
  } else if (kind === "test") {
    const on = b === "on";
    s += gcLoop("bulb", on, "block", a || "material");
    s += '<text class="svgt" x="200" y="58" text-anchor="middle" style="font-size:12px">' + (on ? "bulb lit: a conductor" : "bulb off: an insulator") + "</text>";
  } else if (kind === "cable") {
    s += '<rect x="40" y="108" width="260" height="46" rx="23" fill="#4a90a4" stroke="' + INK + '" stroke-width="2.5"/>';
    s += '<rect x="40" y="124" width="260" height="14" rx="7" fill="#c97b4a" stroke="' + INK + '" stroke-width="1.5"/>';
    s += '<ellipse cx="300" cy="131" rx="23" ry="23" fill="#4a90a4" stroke="' + INK + '" stroke-width="2.5"/><circle cx="300" cy="131" r="8" fill="#c97b4a" stroke="' + INK + '" stroke-width="1.5"/>';
    s += '<text class="svgt" x="170" y="96" text-anchor="middle" style="font-size:12px">plastic outside: insulator</text>';
    s += '<text class="svgt" x="170" y="178" text-anchor="middle" style="font-size:12px">metal inside: conductor</text>';
  } else if (kind === "appl") {
    s += '<g data-seq="0/2" data-rise="0" data-ms="500"><path d="M70,150 L70,110 Q70,96 90,96 L130,96 Q150,96 150,110 L150,150 Z" fill="#c9503f" stroke="' + INK + '" stroke-width="2"/><path d="M150,118 Q170,118 170,134 Q170,148 150,146" fill="none" stroke="' + INK + '" stroke-width="3"/><path d="M110,150 L110,176 Q110,190 130,190 L200,190" fill="none" stroke="' + INK + '" stroke-width="3"/><rect x="200" y="182" width="26" height="16" rx="3" fill="#8b96a3" stroke="' + INK + '" stroke-width="1.5"/><text class="svgt" x="90" y="203" text-anchor="middle" style="font-size:12px">mains: plugs in</text></g>';
    s += '<g data-seq="1/2" data-rise="0" data-ms="500"><rect x="270" y="100" width="70" height="26" rx="6" fill="#5b8c5a" stroke="' + INK + '" stroke-width="2"/><rect x="340" y="94" width="22" height="38" rx="4" fill="#4a5568" stroke="' + INK + '" stroke-width="2"/><rect x="278" y="106" width="12" height="14" fill="#d9a21c" stroke="' + INK + '" stroke-width="1.3"/><rect x="294" y="106" width="12" height="14" fill="#d9a21c" stroke="' + INK + '" stroke-width="1.3"/><text class="svgt" x="310" y="150" text-anchor="middle" style="font-size:12px">battery powered</text></g>';
  } else if (kind === "series") {
    s += gcWire("M80,80 L80,112 M80,152 L80,190 L320,190 L320,80 L274,80 M232,80 L184,80 M148,80 L80,80");
    s += gcCell(80, 112) + gcDev(256, 80, "bulb", true) + gcDev(166, 80, "buzzer", true);
    s += '<text class="svgt" x="200" y="207" text-anchor="middle" style="font-size:12px">' + (a || "all components in one loop") + "</text>";
  }
  return s + kCap(cap);
}
