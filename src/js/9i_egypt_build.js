// Ancient Egypt, level 6: How were the pyramids built? Pictures are code-drawn sketches. Every claim has a source in the topic's list.

function pyrBase(cap) {
  return kScene(cap, "#f8e6b8", "#fdf3d8") + kSun(52, 40, 13) + kHills(150, 4, 3, "#ecd49a");
}

function pyrBlock(x, y, w, h, seq) {
  return '<g' + (seq != null ? ' data-seq="' + seq + '" data-rise="10" data-ms="600"' : "") + '><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#ead7a4" stroke="#1d2b3a" stroke-width="1.8"/>' +
    '<path d="M' + x + " " + (y + h * 0.5) + "H" + (x + w) + "M" + (x + w * 0.5) + " " + y + "V" + (y + h * 0.5) + '" stroke="#1d2b3a" stroke-width="1" opacity=".3"/></g>';
}

// A pyramid made of courses of blocks that build up from the bottom. n courses, the first upTo are drawn.
function pyrCourses(cx, base, top, halfW, n, upTo, seq) {
  const h = (base - top) / n;
  let o = "";
  for (let i = 0; i < (upTo == null ? n : upTo); i++) {
    const yb = base - i * h, yt = yb - h;
    const wb = halfW * (1 - (base - yb) / (base - top)), wt = halfW * (1 - (base - yt) / (base - top));
    o += (seq === false ? "<g>" : '<g data-seq="' + i + "/" + n + '" data-rise="6" data-ms="520">') +
      '<path d="M' + (cx - wb).toFixed(1) + " " + yb.toFixed(1) + "L" + (cx + wb).toFixed(1) + " " + yb.toFixed(1) + "L" + (cx + wt).toFixed(1) + " " + yt.toFixed(1) + "L" + (cx - wt).toFixed(1) + " " + yt.toFixed(1) +
      'Z" fill="' + (i % 2 ? "#e2c98e" : "#ead7a4") + '" stroke="#1d2b3a" stroke-width="1.3" stroke-linejoin="round"/>';
    for (let j = 1; j < 5; j++) {
      const x = cx - wt + (2 * wt * j) / 5;
      o += '<path d="M' + x.toFixed(1) + " " + yb.toFixed(1) + "V" + yt.toFixed(1) + '" stroke="#1d2b3a" stroke-width="0.8" opacity=".22"/>';
    }
    o += "</g>";
  }
  return o;
}

function pyrShade(cx, base, top, halfW) {
  return '<path d="M' + cx + " " + top + "L" + (cx + halfW) + " " + base + "H" + cx + 'Z" fill="#8a6a3a" opacity=".16"/>';
}

function pyrFinishedSVG(cap) {
  return pyrBase("The Great Pyramid at Giza") + pyrCourses(190, 172, 40, 128, 13) + pyrShade(190, 172, 40, 128) +
    '<g data-at="metres" data-rise="10"><path d="M344 40V172M338 40H350M338 172H350" stroke="#1d2b3a" stroke-width="2" fill="none"/>' +
    '<text class="svgt" x="340" y="112" text-anchor="end" style="font-size:15px">about</text><text class="svgt" x="340" y="130" text-anchor="end" style="font-size:15px">147 m</text></g>' +
    kCap(cap || "About 2.3 million blocks");
}

function pyrStonesSVG() {
  const cx = 118, base = 176, top = 30, hw = 104, ink = "#1d2b3a";
  return kScene("A cutaway of the Great Pyramid showing three kinds of stone", "#f8e6b8", "#fdf3d8") +
    '<path d="M' + cx + " " + top + "L" + (cx + hw) + " " + base + "H" + (cx - hw) + 'Z" fill="#f3ead0" stroke="' + ink + '" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<path d="M' + cx + " " + (top + 34) + "L" + (cx + 80) + " " + (base - 8) + "H" + (cx - 80) + 'Z" fill="#d9c48f" stroke="' + ink + '" stroke-width="2" stroke-linejoin="round"/>' +
    '<rect x="' + (cx - 26) + '" y="118" width="52" height="30" rx="3" fill="#9a6b6b" stroke="' + ink + '" stroke-width="2"/>' +
    '<path d="M' + (cx - 20) + " 126h6M" + (cx - 4) + " 134h6M" + (cx + 10) + " 124h6M" + (cx + 4) + " 142h6" + '" stroke="#1d2b3a" stroke-width="2" opacity=".35"/>' +
    '<g data-seq="0/3" data-rise="12"><path d="M222 54L150 78" stroke="' + ink + '" stroke-width="2"/><circle cx="150" cy="78" r="4" fill="' + ink + '"/><text class="svgt" x="228" y="52" style="font-size:16px">Fine limestone</text><text class="svgt" x="228" y="70" style="font-size:16px">on the outside</text></g>' +
    '<g data-seq="1/3" data-rise="12"><path d="M222 108L138 106" stroke="' + ink + '" stroke-width="2"/><circle cx="138" cy="106" r="4" fill="' + ink + '"/><text class="svgt" x="228" y="106" style="font-size:16px">Plainer limestone</text><text class="svgt" x="228" y="124" style="font-size:16px">in the middle</text></g>' +
    '<g data-seq="2/3" data-rise="12"><path d="M222 160L146 140" stroke="' + ink + '" stroke-width="2"/><circle cx="146" cy="140" r="4" fill="' + ink + '"/><text class="svgt" x="228" y="162" style="font-size:16px">Hard granite in</text><text class="svgt" x="228" y="180" style="font-size:16px">the king\u2019s chambers</text></g>' +
    kCap("Three kinds of stone");
}

// Steps of one block's journey.
function pyrStepSVG(k) {
  const ink = "#1d2b3a";
  if (k === 0) {
    let o = pyrBase("1. Cut blocks at the quarry");
    o += '<path d="M0 36H116L150 70V172H0Z" fill="#eadcb4" stroke="' + ink + '" stroke-width="2.4" stroke-linejoin="round"/><path d="M8 78H146M8 112H146M8 144H146" stroke="' + ink + '" stroke-width="1.2" opacity=".28"/>';
    o += pyrBlock(96, 118, 40, 26, null);
    [[176, 0], [212, 1], [248, 2]].forEach(function (p) {
      o += kFigure(p[0], 172, 0.78, { dir: -1, pose: "up", robe: "#f2ead6", trim: p[1] % 2 ? "#c8432f" : "#2f5fd0", walk: 0 });
    });
    o += pyrBlock(296, 144, 46, 28, "0/3") + pyrBlock(344, 144, 46, 28, "1/3") + pyrBlock(318, 116, 46, 28, "2/3");
    return o + kCap("1. Cut blocks at the quarry");
  }
  if (k === 1) {
    let o = kScene("Boats carry blocks along the Nile", "#f8e6b8", "#fdf3d8") + kSun(340, 38, 12);
    o += kHills(104, 3, 5, "#ecd49a") + kTree(70, 112, 0.6) + kTree(300, 112, 0.55);
    o += kDefs(kGrad("pyw", [[0, "#7cc3e8"], [1, "#4fa5d8"]])).replace("<defs>", "<defs>") + '<rect x="0" y="116" width="400" height="94" fill="url(#pyw)"/>';
    for (let i = 0; i < 6; i++) o += '<path class="kshim" style="animation-delay:' + (i * 0.6) + 's" d="M' + (20 + i * 62) + " " + (126 + (i % 3) * 30) + 'q8 -4 16 0t16 0" stroke="#fff" stroke-width="1.6" fill="none" opacity=".55" stroke-linecap="round"/>';
    o += '<path id="pyA" d="M20 142H380" fill="none" stroke="none"/><path id="pyB" d="M20 178H380" fill="none" stroke="none"/>';
    const load = function (x, y) { return pyrBlock(x - 21, y - 23, 17, 14, null) + pyrBlock(x + 4, y - 23, 17, 14, null); };
    o += '<g class="mride" data-path="#pyA" data-ms="12000" data-loop="1" data-rest="0.5">' + kBoat(200, 142, 1.7) + load(200, 142) + "</g>";
    o += '<g class="mride" data-path="#pyB" data-ms="14000" data-delay="1400" data-loop="1" data-rest="0.2">' + kBoat(92, 178, 1.7) + load(92, 178) + "</g>";
    return o + kCap("2. Boats carry blocks on the Nile");
  }
  if (k === 2) {
    let o = kScene("Teams drag a block on a sledge over sand", "#f8e6b8", "#fdf3d8") + kSun(350, 36, 12) + kHills(128, 3, 2, "#e9cf94") + '<rect x="0" y="150" width="400" height="60" fill="#dcbd80"/>';
    o += '<ellipse cx="46" cy="170" rx="22" ry="4" fill="#5a4326" opacity=".35"/>';
    const W = ' data-walk="46" data-dir="-1" data-ms="3600" data-delay="300"';
    o += '<g class="mwalk"' + W + '><path d="M196 156H304" stroke="' + ink + '" stroke-width="5" stroke-linecap="round"/><path d="M190 154Q190 158 196 158" stroke="' + ink + '" stroke-width="4" fill="none"/>' +
      '<rect x="210" y="108" width="80" height="48" fill="#ead7a4" stroke="' + ink + '" stroke-width="2.5"/><path d="M210 132H290M250 108V156" stroke="' + ink + '" stroke-width="1.2" opacity=".35"/>' +
      '<path d="M196 150Q130 150 70 138" stroke="#8a6a3a" stroke-width="2.4" fill="none"/></g>';
    [70, 98, 126, 154].forEach(function (x, i) { o += kFigure(x, 172, 0.78, { dir: -1, pose: "hold", robe: "#f2ead6", trim: i % 2 ? "#c8432f" : "#2f5fd0", walk: 46, walkMs: 3600, walkDelay: 300 }); });
    o += kFigure(34, 172, 0.78, { dir: -1, item: "jar", pose: "hold", robe: "#f2ead6", trim: "#17856b", walk: 46, walkMs: 3600, walkDelay: 300 });
    return o + kCap("3. Teams drag each block on a sledge");
  }
  if (k === 3) {
    let o = kScene("Blocks are hauled up a ramp. Experts debate how", "#f8e6b8", "#fdf3d8") + kSun(52, 40, 12) + kHills(160, 3, 4, "#ecd49a");
    o += '<path d="M70 172H300L238 96H132Z" fill="#ead7a4" stroke="' + ink + '" stroke-width="2.4" stroke-linejoin="round"/><path d="M84 148H286M104 124H268" stroke="' + ink + '" stroke-width="1.3" opacity=".3"/>';
    o += '<path d="M238 96L396 172H300Z" fill="#c9a86a" stroke="' + ink + '" stroke-width="2.4" stroke-linejoin="round"/>';
    o += '<path id="pyR" d="M386 168L248 102" fill="none" stroke="none"/><g class="mride" data-path="#pyR" data-ms="6000" data-loop="1" data-rest="0.5"><g transform="translate(317,135)"><path d="M-14 6H14" stroke="' + ink + '" stroke-width="4" stroke-linecap="round"/><rect x="-12" y="-8" width="24" height="14" fill="#ead7a4" stroke="' + ink + '" stroke-width="1.8"/></g></g>';
    o += kFigure(150, 98, 0.55, { dir: 1, pose: "up", walk: 20, walkMs: 2500, walkDelay: 600 }) + kFigure(178, 98, 0.55, { dir: 1, robe: "#f2ead6", trim: "#2f5fd0" });
    o += '<g data-at="debate" data-rise="10"><text class="svgt" x="230" y="64" text-anchor="middle" style="font-size:30px;fill:#8a4a9e">?</text></g>';
    return o + kCap("4. Blocks go up. How? Experts debate");
  }
  if (k === 4) {
    let o = pyrBase("5. Smooth limestone covers the outside") + pyrCourses(190, 172, 40, 128, 13, 13, false) + pyrShade(190, 172, 40, 128);
    o += '<g data-delay="900" data-rise="10" data-ms="1500"><path d="M190 40L318 172H62Z" fill="#f6efd8" stroke="' + ink + '" stroke-width="2.6" stroke-linejoin="round" opacity=".96"/><path d="M190 40L318 172H190Z" fill="#8a6a3a" opacity=".13"/></g>';
    o += kFigure(352, 172, 0.7, { dir: -1, robe: "#f2ead6", trim: "#c8432f" });
    return o + kCap("5. Smooth limestone covers the outside");
  }
  return pyrFinishedSVG("6. Finished: about 147 m high");
}

function pyrSteps() {
  const caps = [
    "First, workers cut blocks out of the rock at a quarry. They used copper tools.",
    "Next, boats carry the stone along the Nile and the waterways to Giza.",
    "At Giza, teams drag each block on a sledge over the sand. Someone pours water in front of it.",
    "Then the blocks are hauled up. Experts still debate exactly how they were lifted.",
    "Last, smooth limestone is added to cover the outside.",
    "The Great Pyramid is finished. It stood about 147 metres high."
  ];
  return caps.map(function (c, i) { return { cap: c, svg: pyrStepSVG(i) }; });
}

function merersLogSVG() {
  const ink = "#1d2b3a";
  function glyph(c, r, x, y) {
    const t = (c + r) % 4;
    if (t === 0) return '<ellipse cx="' + x + '" cy="' + y + '" rx="7" ry="4" fill="none" stroke="' + ink + '" stroke-width="1.8"/><circle cx="' + x + '" cy="' + y + '" r="1.8" fill="' + ink + '"/>';
    if (t === 1) return '<path d="M' + (x - 7) + " " + y + "l3.5 -4 3.5 4 3.5 -4 3.5 4" + '" stroke="' + ink + '" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
    if (t === 2) return '<path d="M' + (x - 6) + " " + (y + 4) + "Q" + x + " " + (y - 8) + " " + (x + 6) + " " + (y + 2) + "L" + (x + 2) + " " + (y + 4) + '" stroke="' + ink + '" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
    return '<path d="M' + x + " " + (y + 5) + "V" + (y - 5) + "M" + x + " " + (y - 1) + "L" + (x - 5) + " " + (y - 5) + "M" + x + " " + (y - 1) + "L" + (x + 5) + " " + (y - 5) + '" stroke="' + ink + '" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
  }
  let o = kScene("A papyrus logbook with columns of writing and a boat", "#f8e6b8", "#fdf3d8");
  o += '<rect x="46" y="34" width="308" height="132" rx="8" fill="#f3e7c4" stroke="' + ink + '" stroke-width="2.6"/><rect x="36" y="28" width="14" height="144" rx="7" fill="#d9c48f" stroke="' + ink + '" stroke-width="2"/><rect x="350" y="28" width="14" height="144" rx="7" fill="#d9c48f" stroke="' + ink + '" stroke-width="2"/>';
  for (let c = 0; c < 4; c++) {
    o += '<g data-seq="' + c + '/4" data-rise="10" data-ms="700"><path d="M' + (86 + c * 62) + ' 42V158" stroke="' + ink + '" stroke-width="1" opacity=".18"/>';
    for (let r = 0; r < 5; r++) o += glyph(c, r, 70 + c * 62, 54 + r * 22);
    o += "</g>";
  }
  o += '<g data-at="boat" data-rise="12">' + kBoat(318, 150, 0.8) + "</g>";
  return o + kCap("Merer\u2019s logbook");
}

function rampDebateSVG() {
  const ink = "#1d2b3a";
  function card(x, title, inner, i) {
    return '<g data-seq="' + i + '/3" data-rise="12" data-ms="800"><rect x="' + x + '" y="10" width="124" height="170" rx="10" fill="#fbfbf4" stroke="' + ink + '" stroke-width="2.4"/>' +
      '<g transform="translate(' + x + ',12)"><path d="M62 24L112 128H12Z" fill="#ead7a4" stroke="' + ink + '" stroke-width="2" stroke-linejoin="round"/>' + inner + "</g>" +
      '<text class="svgt" x="' + (x + 62) + '" y="158" text-anchor="middle" style="font-size:14px">' + title[0] + '</text><text class="svgt" x="' + (x + 62) + '" y="173" text-anchor="middle" style="font-size:14px">' + title[1] + "</text></g>";
  }
  const zig = '<path d="M110 126L84 102L100 94L74 70L88 62L66 40" stroke="#b5553a" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  const spi = '<path d="M20 116Q62 132 104 114M28 92Q62 104 96 92M40 68Q62 76 82 66" stroke="#b5553a" stroke-width="5" fill="none" stroke-linecap="round"/>';
  const ins = '<path d="M34 124L58 92L46 80L62 52" stroke="#8a4a9e" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 8"/>';
  return '<svg viewBox="0 0 400 210" role="img" aria-label="Three ideas for how the blocks were lifted: a zig-zag ramp, a spiral ramp, and a ramp inside"><rect width="400" height="210" rx="8" fill="#fdf3d8"/>' +
    card(8, ["Zig-zag ramp", "on the outside"], zig, 0) + card(138, ["A ramp spiralling", "round the outside"], spi, 1) + card(268, ["A ramp inside", "(more disputed)"], ins, 2) +
    '<text class="svgt" x="200" y="203" text-anchor="middle" style="font-size:15px">Nobody knows for certain</text></svg>';
}

function workerEstSVG() {
  const ink = "#1d2b3a", sc = 270 / 30000;
  return '<svg viewBox="0 0 400 210" role="img" aria-label="Two estimates of how many people worked on the Great Pyramid: about 10,000, and 20,000 to 30,000"><rect width="400" height="210" rx="8" fill="#fdf3d8"/>' +
    '<g data-seq="0/2" data-rise="12" data-ms="800"><text class="svgt" x="20" y="36" style="font-size:16px">One report: about 10,000 workers fed</text><rect x="20" y="46" width="' + (10000 * sc).toFixed(0) + '" height="30" rx="6" fill="#17856b" stroke="' + ink + '" stroke-width="2.2"/></g>' +
    '<g data-seq="1/2" data-rise="12" data-ms="800"><text class="svgt" x="20" y="112" style="font-size:16px">Another estimate: 20,000 to 30,000 needed</text><rect x="20" y="122" width="' + (20000 * sc).toFixed(0) + '" height="30" rx="6" fill="#c8761f" stroke="' + ink + '" stroke-width="2.2"/><rect x="' + (20 + 20000 * sc).toFixed(0) + '" y="122" width="' + (10000 * sc).toFixed(0) + '" height="30" rx="6" fill="#f0b429" stroke="' + ink + '" stroke-width="2.2"/></g>' +
    '<text class="svgt" x="200" y="192" text-anchor="middle" style="font-size:15px">Both are estimates, not exact counts</text></svg>';
}

// ---- Level 6 data ----
(function () {
  const EG = TOPICS.filter(function (t) { return t.id === "his-egypt"; })[0];
  EG.sources.push(
    { id: "NOVA-PYRAMID", text: "NOVA (PBS), How Was the Great Pyramid Built?: the Great Pyramid needed three types of stone: high-quality limestone outside, a more common limestone in the core, and granite for the king's chambers; copper from Sinai was imported for cutting tools; papyri found at Wadi al-Jarf list times, dates and cargo deliveries (checked 22 Dec 2026).", url: "https://www.pbs.org/wgbh/nova/article/how-was-the-great-pyramid-built" },
    { id: "NG-GIZA-BUILD", text: "National Geographic, How were the Pyramids of Giza built? (updated Aug 2025): Khufu began the Great Pyramid in about 2550 BC; it was about 481 feet (147 metres) tall at first; an estimated 2.3 million blocks average 2.5 to 15 tons each; boatmen used the Nile and artificial waterways to bring materials; some suggest ramps that zig-zagged or spiralled outside, a more controversial theory uses internal ramps; evidence shows workers were valued and rotated in and out (checked 22 Dec 2026).", url: "https://www.nationalgeographic.com/history/article/giza-pyramids" },
    { id: "NG-MERER", text: "National Geographic, Red Sea Scrolls: in 2013, 30 papyri were found in man-made limestone caves at Wadi al-Jarf, a port on the Red Sea; they include the eyewitness account of Merer, who took part in building Khufu's Great Pyramid (checked 22 Dec 2026).", url: "https://www.nationalgeographic.com/premium/article/red-sea-scrolls-pyramids-egypt" },
    { id: "LRB-MERER", text: "London Review of Books, The Red Sea Scrolls: Merer was a mid-level official or inspector who oversaw a team of forty men transporting limestone for Giza by ship (checked 22 Dec 2026).", url: "https://www.lrb.co.uk/the-paper/v47/n08/robert-cioffi/in-gold-and-lapis-lazuli" },
    { id: "HISTORY-MERER", text: "History.com, Egypt's oldest papyri detail Great Pyramid construction: Merer's logbook, found in 2013, reports that limestone blocks from Tura, used to cover the pyramid's outside, were moved by boat (checked 22 Dec 2026).", url: "https://www.history.com/news/egypts-oldest-papyri-detail-great-pyramid-construction" },
    { id: "UVA-SLEDGE", text: "University of Amsterdam, Egyptian pyramids (Physical Review Letters, 2014): Egyptians put heavy objects on a sledge pulled over sand; a wall painting in the tomb of Djehutihotep shows a person wetting the sand; physicists found damp sand halves the number of workers needed (checked 22 Dec 2026).", url: "https://iop.uva.nl/content/news/2014/00/prl-egyptian-pyramids.html" },
    { id: "ARCH-SAND", text: "Archaeology magazine, Wet Sand May Have Helped Egyptians Move Pyramid Stones (2014): the painting dates to about 1900 BC and shows 172 men hauling a statue; dry sand works less well and sand that is too wet does not work either; there is an optimum stiffness (checked 22 Dec 2026).", url: "https://archaeology.org/news/2014/05/02/140502-egypt-pyramid-sand/" },
    { id: "PSU-PYRAMID", text: "Penn State, How were Egyptian pyramids built?: estimates suggest between 20,000 and 30,000 labourers were needed for the Great Pyramid (checked 22 Dec 2026).", url: "https://www.psu.edu/news/research/story/probing-question-how-were-egyptian-pyramids-built" }
  );
  EG.levels.push({
    n: 6,
    think: "sequence",
    skill: "build-process",
    lesson: [
      {
        say: "Look at the Great Pyramid at Giza. It was built for Pharaoh Khufu about 4,500 years ago. It stood about 147 metres tall at first. It was made from about 2.3 million blocks of stone. There were no cranes and no engines. So how did people do it?",
        svg: pyrFinishedSVG(),
        fact: "The Great Pyramid was built for Pharaoh Khufu. An estimated 2.3 million blocks each weigh 2.5 to 15 tons on average.",
        words: [["quarry", "a place where stone is cut out of the ground"], ["block", "a big, solid piece of stone"]],
        spots: [SF(0.46, 0.2, "Khufu's pyramid", "It was built for Pharaoh Khufu about 4,500 years ago."), SF(0.46, 0.62, "The blocks", "An estimated 2.3 million blocks went into it. Each weighs between 2.5 and 15 tons on average.")]
      },
      {
        say: "The pyramid used three kinds of stone. The outside was fine limestone. The middle was a plainer limestone. The king's chambers inside were made of granite.",
        svg: pyrStonesSVG(),
        predict: {
          q: "Which stone was used for the king's chambers?",
          options: ["Granite", "Mud brick", "Wood"],
          correct: 0,
          why: "The king's chambers were made of granite, a very hard rock. The outside was high-quality limestone."
        },
        fact: "The Great Pyramid used high-quality limestone outside, a more common limestone in the core, and granite for the king's chambers.",
        words: [["limestone", "a pale rock that is used for building"], ["granite", "a very hard rock"]]
      },
      {
        say: "Now follow one block on its journey from the rock to the pyramid. Press Next step to move along. Or press Play all to watch the whole journey.",
        draw: function (el) { return drawSteps(el, { steps: pyrSteps() }); }
      },
      {
        say: "How do we know how the stone travelled? In 2013 archaeologists found papyrus logbooks in caves at Wadi al-Jarf, an old port on the Red Sea. A man called Merer wrote them. He was an inspector who led a team. They sailed boats loaded with limestone from the Tura quarries to Giza.",
        svg: merersLogSVG(),
        predict: {
          q: "What do Merer's logbooks tell us?",
          options: ["How a team took limestone by boat to Giza", "Who the pharaoh married", "How to read hieroglyphs"],
          correct: 0,
          why: "The logbooks record the daily work of Merer's team. They sailed limestone from Tura to Giza. They are real evidence from the time."
        },
        fact: "Merer's logbooks were found in 2013. They record a team taking limestone by boat from the Tura quarries to Giza.",
        words: [["papyrus", "paper made from a reed that grows by the Nile"], ["logbook", "a record of what happened each day"]],
        spots: [SF(0.4, 0.5, "The writing", "Merer was an inspector. He led a team and wrote down their work."), SF(0.8, 0.68, "The boat", "The team sailed limestone along the Nile to Giza.")]
      },
      {
        say: "At Giza the blocks had to be dragged over sand on sledges. A tomb painting from about 1900 BC shows a person pouring water in front of a sledge. Egyptologists thought it was part of a ceremony. Scientists tried it. Try it yourself. Slide the water up and watch the pullers.",
        draw: function (el) { return drawSledge(el); },
        fact: "Physicists found that damp sand halves the number of workers needed to pull a sledge. Sand that is too wet does not work as well.",
        words: [["sledge", "a flat frame that slides over the ground to carry heavy loads"], ["friction", "the rubbing force that makes sliding harder"]]
      },
      {
        say: "How were the blocks lifted? Nobody knows for certain. One idea is a ramp that zig-zags up the outside. Another is a ramp that spirals round. A third, more disputed idea puts a ramp inside the pyramid.",
        svg: rampDebateSVG(),
        predict: {
          q: "Do experts agree on exactly how the blocks were lifted?",
          options: ["No. There are several ideas and none is proved", "Yes. They all agree it was one straight ramp", "Yes. They used cranes"],
          correct: 0,
          why: "Experts still debate it. Outside ramps are one idea and inside ramps are a more disputed one."
        },
        fact: "Some experts suggest ramps zig-zagged or spiralled round the outside. A more controversial theory uses internal ramps.",
        words: [["ramp", "a sloping path that lets heavy things be pulled up"]],
        spots: [SF(0.2, 0.5, "Outside ramp", "A ramp that zig-zagged up the outside is one idea."), SF(0.83, 0.5, "Inside ramp", "A ramp inside the pyramid is a more disputed idea.")]
      },
      {
        say: "How many people worked on it? Nobody counted them. One report says about 10,000 workers were fed. Another estimate says 20,000 to 30,000 were needed. You met the evidence in the last lesson: tombs, bread and beer, and a workers' town. Workers were valued, and teams took turns.",
        svg: workerEstSVG(),
        fact: "Estimates of the workforce differ. Evidence suggests workers were valued and teams rotated in and out.",
        words: [["estimate", "a careful guess based on evidence"]]
      },
      {
        say: "So remember the journey. Cut the stone. Sail it down the Nile. Drag it on a sledge. Haul it up. Then cover the outside.",
        svg: chainSVG(["Cut blocks at the quarry", "Sail them along the Nile", "Drag them on sledges", "Haul them up the pyramid"])
      }
    ],
    do: {
      engine: "explain",
      cfg: {
        title: "Follow the block",
        hint: "Think about the journey from the quarry to the pyramid.",
        cases: [
          {
            story: "One limestone block travels to the pyramid.",
            slots: [
              { lead: "First, workers cut the block at a...", a: "quarry", w: [{ t: "palace", tag: "place-swap" }, { t: "market", tag: "place-swap" }], hint: "A quarry is where stone is cut." },
              { lead: "Then boats carry it along the...", a: "River Nile", w: [{ t: "Thames", tag: "wrong-river" }, { t: "Tigris", tag: "wrong-river" }], hint: "Egypt's great river." },
              { lead: "At Giza, teams drag it on a...", a: "sledge", w: [{ t: "motor lorry", tag: "modern-machines" }, { t: "crane", tag: "modern-machines" }], hint: "A flat frame that slides over sand." },
              { lead: "To pull it more easily, the sand may have been...", a: "made damp", w: [{ t: "set on fire", tag: "silly-guess" }, { t: "covered in ice", tag: "climate-mix" }], hint: "Scientists tested this." }
            ]
          },
          {
            story: "Check what the evidence tells us.",
            slots: [
              { lead: "Merer's logbook was written on...", a: "papyrus", w: [{ t: "clay tablets", tag: "civ-mix" }, { t: "stone slabs", tag: "material-guess" }], hint: "Paper made from a reed." },
              { lead: "The logbooks were found near the...", a: "Red Sea", w: [{ t: "Atlantic Ocean", tag: "place-swap" }, { t: "Black Sea", tag: "place-swap" }], hint: "At the port of Wadi al-Jarf." },
              { lead: "On how the blocks were lifted, experts...", a: "still debate", w: [{ t: "all agree exactly", tag: "false-certainty" }, { t: "have never had an idea", tag: "no-ideas" }], hint: "There are several ramp ideas." },
              { lead: "On how many workers there were, estimates...", a: "differ", w: [{ t: "all agree on one number", tag: "false-certainty" }, { t: "do not exist", tag: "no-ideas" }], hint: "About 10,000 or 20,000 to 30,000." }
            ]
          }
        ]
      }
    },
    quiz: [
      { q: "Which stone was used for the king's chambers inside the Great Pyramid?", a: "Granite", w: [{ t: "Mud brick", tag: "material-guess" }, { t: "Gold", tag: "treasure-guess" }], why: "The king's chambers were made of granite. The outside was high-quality limestone.", src: "NOVA-PYRAMID" },
      { q: "What did Merer's logbook record?", a: "A team taking limestone by boat to Giza", w: [{ t: "A battle against a rival king", tag: "story-guess" }, { t: "A list of the pharaoh's gods", tag: "topic-swap" }], why: "Merer led a team that sailed limestone from Tura to Giza. They wrote it down on papyrus.", src: "HISTORY-MERER" },
      { q: "What did scientists find about damp sand and sledges?", a: "Damp sand makes a sledge easier to pull, so fewer people are needed", w: [{ t: "Damp sand makes a sledge harder to pull", tag: "reverse" }, { t: "Sand makes no difference at all", tag: "no-effect" }], why: "Damp sand halves the number of workers needed. Sand that is too wet does not work as well.", src: "UVA-SLEDGE" },
      { q: "Do experts agree on exactly how the blocks were lifted?", a: "No. There are several ideas, such as outside and inside ramps", w: [{ t: "Yes. They all agree on cranes", tag: "modern-machines" }, { t: "Yes. They all agree on one straight ramp", tag: "false-certainty" }], why: "Experts debate it. Outside ramps are one idea. Inside ramps are a more controversial one.", src: "NG-GIZA-BUILD" },
      { q: "Which river carried stone to Giza by boat?", a: "The Nile", w: [{ t: "The Thames", tag: "wrong-river" }, { t: "The Tigris", tag: "wrong-river" }], why: "Boatmen used the Nile and artificial waterways to bring materials to Giza.", src: "NG-GIZA-BUILD", spiral: true }
    ]
  });
})();
