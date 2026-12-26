// Pilot: Normans. A long stitched strip in the style of the Bayeux Tapestry, drawn by us. Tap the numbers to read it.
// Facts: BM-BAYEUX (37 ships, 58 scenes in 13 sections, Halley's Comet after Harold becomes king, the arrow is debated, probably made around Canterbury, Bishop Odo).

function nmStripFrag() {
  const ink = "#1d2b3a", red = "#a8553a", blue = "#2f5fd0", green = "#5a7a4a", gold = "#d9a21f";
  let s = '<rect x="0" y="18" width="900" height="22" fill="#e6d6a8"/><rect x="0" y="176" width="900" height="22" fill="#e6d6a8"/>';
  for (let x = 10; x < 900; x += 46) s += '<path d="M' + x + " 29Q" + (x + 10) + " 20 " + (x + 20) + ' 29" fill="none" stroke="' + red + '" stroke-width="2"/><path d="M' + x + " 187Q" + (x + 10) + " 178 " + (x + 20) + ' 187" fill="none" stroke="' + green + '" stroke-width="2"/>';
  // ships
  [[30, 0], [112, 1], [194, 0]].forEach(function (p) {
    const x = p[0], c = p[1] ? blue : red;
    s += '<path d="M' + x + " 140Q" + (x + 34) + " 160 " + (x + 76) + " 140L" + (x + 70) + " 128Q" + (x + 38) + " 142 " + (x + 6) + ' 128Z" fill="' + c + '" stroke="' + ink + '" stroke-width="2"/><path d="M' + (x + 38) + " 132V84L" + (x + 62) + ' 104Z" fill="#efe3c0" stroke="' + ink + '" stroke-width="2"/><path d="M' + (x + 38) + " 132V80" + '" stroke="' + ink + '" stroke-width="2.4"/>';
    for (let k = 0; k < 4; k++) s += '<circle cx="' + (x + 14 + k * 14) + '" cy="126" r="5" fill="' + (k % 2 ? gold : red) + '" stroke="' + ink + '" stroke-width="1.4"/>';
  });
  s += '<path d="M20 150Q60 162 100 150T180 150T260 150" fill="none" stroke="' + blue + '" stroke-width="2.4" opacity=".6"/>';
  // king and comet
  s += '<g transform="translate(360,150)"><rect x="-26" y="-34" width="52" height="34" fill="' + red + '" stroke="' + ink + '" stroke-width="2"/><circle cx="0" cy="-52" r="12" fill="#e8c9a0" stroke="' + ink + '" stroke-width="2"/><path d="M-12 -62L-8 -72L-3 -64L0 -74L3 -64L8 -72L12 -62Z" fill="' + gold + '" stroke="' + ink + '" stroke-width="1.6"/></g>';
  s += '<g transform="translate(470,70)"><path d="M-70 -6L-8 0L-70 8Z" fill="#efe3c0" stroke="' + ink + '" stroke-width="1.6"/><circle r="9" fill="' + gold + '" stroke="' + ink + '" stroke-width="2"/><path d="M-70 -2L-10 2" stroke="' + red + '" stroke-width="3"/></g>';
  // horsemen and shield wall
  for (let k = 0; k < 3; k++) {
    const x = 540 + k * 56;
    s += '<g transform="translate(' + x + ',150)"><path d="M-22 -8Q-8 -34 18 -24L26 -34L30 -22L24 -8L22 0H12L10 -8H-12L-14 0H-24Z" fill="' + (k % 2 ? "#6b4a2f" : "#8a6a44") + '" stroke="' + ink + '" stroke-width="2"/><circle cx="4" cy="-38" r="8" fill="#e8c9a0" stroke="' + ink + '" stroke-width="2"/><path d="M-4 -46H12L8 -38H-2Z" fill="#8f949c" stroke="' + ink + '" stroke-width="1.4"/><path d="M12 -34L34 -64" stroke="' + ink + '" stroke-width="2.4"/></g>';
  }
  for (let k = 0; k < 4; k++) {
    const x = 730 + k * 24;
    s += '<g transform="translate(' + x + ',150)"><rect x="-10" y="-52" width="20" height="30" rx="5" fill="' + (k % 2 ? blue : red) + '" stroke="' + ink + '" stroke-width="2"/><circle cy="-64" r="7" fill="#e8c9a0" stroke="' + ink + '" stroke-width="1.8"/><rect x="-7" y="-22" width="14" height="20" fill="' + green + '" stroke="' + ink + '" stroke-width="1.6"/></g>';
  }
  // figure with an arrow
  s += '<g transform="translate(850,150)"><rect x="-9" y="-48" width="18" height="46" rx="5" fill="' + blue + '" stroke="' + ink + '" stroke-width="2"/><circle cy="-60" r="9" fill="#e8c9a0" stroke="' + ink + '" stroke-width="2"/><path d="M-30 -92L-4 -64" stroke="' + ink + '" stroke-width="2.4"/><path d="M-4 -64l-8 -3l5 -6" fill="' + ink + '"/></g>';
  return s;
}

(function () {
  ixInsertBefore("his-normans", "A comet blazes in the border", ixRead({
    say: "Read a long stitched strip, in the style of the Bayeux Tapestry. Slide along it and tap every number to find out what it shows.",
    w: 900, frag: nmStripFrag(), cap: "A tapestry-style strip",
    alt: "A long stitched strip showing ships, a king under a comet, horsemen and a figure with an arrow",
    spots: [
      { x: 110, y: 92, label: "Ships", text: "The real Bayeux Tapestry shows 37 ships." },
      { x: 360, y: 68, label: "A king", text: "In the tapestry a comet appears after Harold becomes king. It is the first known picture of Halley's Comet." },
      { x: 470, y: 52, label: "The comet", text: "Halley's Comet is drawn in the border of one scene." },
      { x: 600, y: 96, label: "Horsemen", text: "The Normans fought with cavalry. Historians think about 2,000 to 3,000 of them were at Hastings." },
      { x: 780, y: 76, label: "Shield wall", text: "The English fought on foot, in a shield wall." },
      { x: 850, y: 68, label: "The arrow", text: "Whether the figure with an arrow in the eye is Harold is debated. The arrow is likely a 19th-century addition." },
      { x: 450, y: 188, label: "The stitching", text: "It is an embroidery of dyed wool on linen, not a woven tapestry. Most scholars think it was made in England, probably around Canterbury." }
    ]
  }));
})();
