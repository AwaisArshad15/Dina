// Social studies stop: Ancient Egypt. Level 1, "Why here?".
// Pictures are simple sketches drawn in code. They are labelled as sketches, not exact maps.

function nileMapSVG(towns) {
  let houses = "";
  if (towns) {
    [[196, 152], [196, 206], [234, 128], [234, 180]].forEach(function (p) {
      houses += '<g transform="translate(' + p[0] + "," + p[1] + ')"><rect x="-9" y="-6" width="18" height="13" fill="#e8dcc4" stroke="#1d2b3a" stroke-width="2"/>' +
        '<path d="M-12 -6L0 -16L12 -6Z" fill="#b5553a" stroke="#1d2b3a" stroke-width="2" stroke-linejoin="round"/></g>';
    });
  }
  return '<svg viewBox="0 0 400 230" role="img" aria-label="A simple sketch of Egypt. Desert on both sides, and the River Nile flowing north through a green valley to the Mediterranean Sea.">' +
    '<rect x="0" y="0" width="400" height="230" rx="8" fill="#efe0b4"/>' +
    '<rect x="0" y="0" width="400" height="36" rx="8" fill="#8ec9e8"/><rect x="0" y="20" width="400" height="16" fill="#8ec9e8"/>' +
    '<text class="svgt" x="20" y="26" style="font-size:16px">Mediterranean Sea</text>' +
    '<path d="M215 112L135 36H295Z" fill="#8fbf6a" stroke="#1d2b3a" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M215 112L165 36M215 112V36M215 112L265 36" stroke="#5fb3e6" stroke-width="4" fill="none"/>' +
    '<rect x="185" y="112" width="60" height="118" fill="#8fbf6a" stroke="#1d2b3a" stroke-width="2"/>' +
    '<path d="M215 230V112" stroke="#5fb3e6" stroke-width="9"/>' +
    '<path d="M215 158L207 174H223Z" fill="#1d2b3a"/><path d="M215 204L207 220H223Z" fill="#1d2b3a"/>' +
    houses +
    '<path d="M148 108L158 92L168 108Z" fill="#e8c26a" stroke="#1d2b3a" stroke-width="2" stroke-linejoin="round"/>' +
    '<text class="svgt" x="142" y="106" text-anchor="end" style="font-size:16px">Giza</text>' +
    '<text class="svgt" x="274" y="86" style="font-size:16px">Delta</text>' +
    '<text class="svgt" x="256" y="190" style="font-size:16px">River Nile</text>' +
    '<text class="svgt" x="22" y="160" style="font-size:18px;fill:#8a6a3a">Desert</text>' +
    '<text class="svgt" x="324" y="160" style="font-size:18px;fill:#8a6a3a">Desert</text>' +
    '<path d="M376 82V54M369 62L376 52L383 62" stroke="#1d2b3a" stroke-width="3" fill="none"/><text class="svgt" x="376" y="102" text-anchor="middle" style="font-size:16px">N</text>' +
    '<text x="12" y="62" style="font:600 12px var(--font-body);fill:#4a5a6a">Simple sketch,</text><text x="12" y="77" style="font:600 12px var(--font-body);fill:#4a5a6a">not an exact map</text></svg>';
}

// One year at the river, drawn from a few numbers so it can be animated or shown still.
// p: { L: water level (top of the water, 116 high flood to 168 low), s: silt thickness, c: crop height 0..1, label, cap }
function floodSVG(p) {
  const FY = 130;
  let crops = "";
  if (p.c > 0) {
    [100, 116, 132, 148, 252, 268, 284, 300].forEach(function (x) {
      const h = Math.round(30 * p.c);
      crops += '<path d="M' + x + " " + (FY - p.s) + "V" + (FY - p.s - h) + '" stroke="#4f9a3a" stroke-width="3" stroke-linecap="round"/>' +
        '<ellipse cx="' + x + '" cy="' + (FY - p.s - h) + '" rx="' + Math.round(5 * p.c + 1) + '" ry="' + Math.round(8 * p.c + 1) + '" fill="#d8b23a" stroke="#1d2b3a" stroke-width="1.5"/>';
    });
  }
  const over = p.L < FY ? '<rect x="90" y="' + p.L + '" width="220" height="' + (FY - p.L) + '" fill="#5fb3e6" opacity=".9"/>' : "";
  const silt = p.s > 0
    ? '<rect x="90" y="' + (FY - p.s) + '" width="70" height="' + p.s + '" fill="#2b211c"/><rect x="240" y="' + (FY - p.s) + '" width="70" height="' + p.s + '" fill="#2b211c"/>'
    : "";
  const lab = p.label
    ? '<text class="svgt" x="125" y="168" text-anchor="middle" style="font-size:16px;fill:#fbfbf4">Black silt</text>' +
      '<path d="M125 150V' + (FY - p.s + 4) + '" stroke="#fbfbf4" stroke-width="2.5"/><path d="M119 ' + (FY - p.s + 10) + "L125 " + (FY - p.s + 4) + "L131 " + (FY - p.s + 10) + '" stroke="#fbfbf4" stroke-width="2.5" fill="none"/>'
    : "";
  return '<svg viewBox="0 0 400 210" role="img" aria-label="' + esc(p.cap) + '">' +
    '<rect x="0" y="0" width="400" height="210" rx="8" fill="#eaf4f8"/>' +
    '<circle cx="364" cy="74" r="16" fill="#f0b429" stroke="#1d2b3a" stroke-width="2.5"/>' +
    '<path d="M0 118L96 130V210H0Z" fill="#e0b878"/><path d="M400 118L304 130V210H400Z" fill="#e0b878"/>' +
    '<path d="M14 124L36 92L58 124Z" fill="#e8c26a" stroke="#1d2b3a" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<rect x="90" y="' + FY + '" width="70" height="80" fill="#9c7a52"/><rect x="240" y="' + FY + '" width="70" height="80" fill="#9c7a52"/>' +
    '<rect x="160" y="170" width="80" height="40" fill="#c9b08a"/>' +
    '<rect x="160" y="' + p.L + '" width="80" height="' + (210 - p.L) + '" fill="#5fb3e6"/>' +
    over + silt + crops + lab +
    '<text class="svgt" x="46" y="190" text-anchor="middle" style="font-size:15px;fill:#6b4e1f">Desert</text>' +
    '<text class="svgt" x="354" y="190" text-anchor="middle" style="font-size:15px;fill:#6b4e1f">Desert</text>' +
    '<text class="svgt" x="200" y="200" text-anchor="middle" style="font-size:15px">Nile</text>' +
    '<text class="svgt" x="200" y="24" text-anchor="middle" style="font-size:18px">' + esc(p.cap) + "</text></svg>";
}

function floodDraw(el) {
  const FINAL = { L: 168, s: 8, c: 1, cap: "4. Farmers plant. The crops grow" };
  function frame(t) {
    function ease(k) { return k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; }
    if (t < 3) return { L: 168 - 52 * ease(t / 3), s: 0, c: 0, cap: "1. Summer: the river rises" };
    if (t < 5) return { L: 116, s: 0, c: 0, cap: "2. The flood covers the fields" };
    if (t < 8) { const u = ease((t - 5) / 3); return { L: 116 + 52 * u, s: 8 * u, c: 0, cap: "3. The water goes down. Black silt stays" }; }
    if (t < 11) return { L: 168, s: 8, c: (t - 8) / 3, cap: FINAL.cap };
    return FINAL;
  }
  if (reduceMotion()) { el.innerHTML = floodSVG(FINAL); return function () {}; }
  let raf = 0, stopped = false, t0 = 0;
  el.innerHTML = floodSVG(frame(0));
  function step(ts) {
    if (stopped) return;
    if (!t0) t0 = ts;
    el.innerHTML = floodSVG(frame(((ts - t0) / 1000) % 12.5));
    raf = requestAnimationFrame(step);
  }
  raf = requestAnimationFrame(step);
  return function () { stopped = true; cancelAnimationFrame(raf); };
}

function twoLandsSVG() {
  const crops = [140, 156, 172, 228, 244, 260].map(function (x) {
    return '<path d="M' + x + ' 120V104" stroke="#4f9a3a" stroke-width="3" stroke-linecap="round"/><ellipse cx="' + x + '" cy="102" rx="4" ry="7" fill="#d8b23a" stroke="#1d2b3a" stroke-width="1.5"/>';
  }).join("");
  return '<svg viewBox="0 0 400 210" role="img" aria-label="A cross-section: red desert on both sides, a strip of black fertile land with crops, and the river in the middle. Tombs stand in the desert.">' +
    '<rect x="0" y="0" width="400" height="210" rx="8" fill="#eaf4f8"/>' +
    '<rect x="0" y="120" width="120" height="90" fill="#d9a066"/><rect x="280" y="120" width="120" height="90" fill="#d9a066"/>' +
    '<rect x="120" y="120" width="160" height="90" fill="#3a2f2a"/>' +
    '<rect x="186" y="140" width="28" height="70" fill="#5fb3e6"/>' +
    crops +
    '<path d="M316 120L338 82L360 120Z" fill="#e8c26a" stroke="#1d2b3a" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<text class="svgt" x="338" y="140" text-anchor="middle" style="font-size:14px;fill:#1d2b3a">tombs</text>' +
    '<text class="svgt" x="60" y="52" text-anchor="middle" style="font-size:17px;fill:#a3481f">Deshret</text><text class="svgt" x="60" y="72" text-anchor="middle" style="font-size:15px">the Red Land</text>' +
    '<text class="svgt" x="200" y="52" text-anchor="middle" style="font-size:17px;fill:#1d2b3a">Kemet</text><text class="svgt" x="200" y="72" text-anchor="middle" style="font-size:15px">the Black Land</text>' +
    '<text class="svgt" x="340" y="52" text-anchor="middle" style="font-size:17px;fill:#a3481f">Deshret</text><text class="svgt" x="340" y="72" text-anchor="middle" style="font-size:15px">the Red Land</text>' +
    '<text class="svgt" x="200" y="196" text-anchor="middle" style="font-size:14px;fill:#fbfbf4">Nile</text>' +
    '</svg>';
}

function chainSVG() {
  const rows = ["The Nile floods in summer", "The flood leaves black silt", "The silt helps crops grow", "People settle beside the river"];
  let out = '<svg viewBox="0 0 400 210" role="img" aria-label="A chain: the Nile floods, the flood leaves silt, silt helps crops grow, people settle beside the river.">';
  rows.forEach(function (r, i) {
    const y = 6 + i * 52;
    out += '<rect x="60" y="' + y + '" width="280" height="38" rx="10" fill="#fbfbf4" stroke="#17856b" stroke-width="3"/>' +
      '<text class="svgt" x="200" y="' + (y + 26) + '" text-anchor="middle" style="font-size:17px">' + esc(r) + "</text>";
    if (i < rows.length - 1) out += '<path d="M200 ' + (y + 40) + "V" + (y + 50) + '" stroke="#1d2b3a" stroke-width="3"/><path d="M193 ' + (y + 44) + "L200 " + (y + 51) + "L207 " + (y + 44) + '" stroke="#1d2b3a" stroke-width="3" fill="none"/>';
  });
  return out + "</svg>";
}

defTopic({
  id: "his-egypt",
  subject: "social",
  year: 4,
  strand: "Earliest civilisations",
  title: "Ancient Egypt",
  status: "draft",
  sources: [
    { id: "NC-Y56-HIS", text: "National Curriculum in England, history, key stage 2: the achievements of the earliest civilisations, with Ancient Egypt as one of four depth-study options (checked 21 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-history-programmes-of-study/national-curriculum-in-england-history-programmes-of-study" },
    { id: "CARNEGIE-NILE", text: "Carnegie Museum of Natural History, Egypt and the Nile: the Blue Nile brings the annual flood (inundation) and most of the river's water and silt; Kemet means black land, the fertile Nile Valley, and Deshret means red land, the hot dry desert; most cemeteries were in the desert, where the flood would not disturb graves and the dry climate preserved tombs (checked 21 Dec 2026).", url: "https://carnegiemnh.org/egypt-and-the-nile" },
    { id: "SMITHSONIAN-SOILS", text: "Smithsonian, Forces of Change, Nile River Egypt: every summer the Nile flooded and carried rich silt onto fields; the floodwaters also washed salts out of the soil (checked 21 Dec 2026).", url: "https://forces.si.edu/soils/02_08_03.html" },
    { id: "NG-NILE-FLOOD", text: "National Geographic, Why ancient Egyptians needed the flooding of the Nile: the flood was an annual summertime event that deposited dark fertile silt, a natural fertiliser that supported a dense population; without the Nile, Egypt would be desert (checked 21 Dec 2026).", url: "https://www.nationalgeographic.com/history/article/nile-flooding-ancient-egypt" },
    { id: "ROM-FARMING", text: "Royal Ontario Museum, Egypt farming: each year the fields were enriched by new silt, so farmers could grow rich crops without extra fertiliser (checked 21 Dec 2026).", url: "https://rom.on.ca/fr/node/9046" },
    { id: "WHE-NILE", text: "World History Encyclopedia, The Nile: the river flows about 6,650 km north to the Mediterranean Sea, an unusual direction for a river (checked 21 Dec 2026).", url: "https://worldhistory.org/nile" },
    { id: "HISTORY-NILE", text: "History.com, Why the Nile River was so important to ancient Egypt: Herodotus wrote that Egypt was given to them by the river; the Nile gave fertile soil, water for irrigation and a route for moving materials (checked 21 Dec 2026).", url: "https://www.history.com/articles/ancient-egypt-nile-river" },
    { id: "OAK-NILE", text: "Oak National Academy, Why was the River Nile important to the Ancient Egyptians (Year 4 history): Egypt is mostly desert, and the Nile makes a fertile green valley across it (checked 21 Dec 2026).", url: "https://www.thenational.academy/pupils/lessons/why-was-the-river-nile-important-to-the-ancient-egyptians-cgwkgr/video" },
    { id: "NG-GIZA", text: "National Geographic, How were the Pyramids of Giza built: the Giza pyramids were built some 4,500 years ago in the Old Kingdom (checked 21 Dec 2026).", url: "https://www.nationalgeographic.com/history/article/giza-pyramids" },
    { id: "WHE-GIZA", text: "World History Encyclopedia: the Great Pyramid of Giza was built about 2560 BCE as the tomb of Pharaoh Khufu (checked 21 Dec 2026).", url: "https://www.worldhistory.org/Great_Pyramid_of_Giza/" },
    { id: "EH-STONEHENGE", text: "English Heritage, History of Stonehenge: the central stone settings were set up in about 2500 BC (checked 21 Dec 2026).", url: "https://www.english-heritage.org.uk/visit/places/stonehenge/history-and-stories/history/" }
  ],
  levels: [
    {
      n: 1,
      think: "place",
      skill: "place-and-cause",
      lesson: [
        {
          say: "Welcome to Egypt, about 4,500 years ago. Look down from above. Most of Egypt is hot, dry desert. But one long river runs through it, the Nile. It flows north to the sea.",
          svg: nileMapSVG(false)
        },
        {
          say: "People need water and food to live. Look at the map again.",
          svg: nileMapSVG(false),
          reveal: nileMapSVG(true),
          predict: {
            q: "Where did most people in Egypt live?",
            options: ["Out in the desert, far from the river", "Close to the river, in the green valley", "High up on the sandy hills"],
            correct: 1,
            why: "Almost everyone lived close to the Nile. It gave them water, and the land beside it was good for growing food."
          }
        },
        {
          say: "Every summer the Nile rose and spilled over its banks. Watch one year at the river. The flood covers the fields, then the water goes down. It also washes the salt out of the soil.",
          draw: floodDraw
        },
        {
          say: "The flood has gone down. Look at the dark layer on the ground.",
          svg: floodSVG({ L: 168, s: 8, c: 0, cap: "The flood has gone down" }),
          reveal: floodSVG({ L: 168, s: 8, c: 1, label: true, cap: "Silt feeds the crops" }),
          predict: {
            q: "What did the flood leave behind on the fields?",
            options: ["Rich black silt", "Heavy red sand", "Salty water"],
            correct: 0,
            why: "The flood left rich black silt. It was a natural fertiliser, so crops grew well every year."
          }
        },
        {
          say: "The Egyptians had names for the two kinds of land. The rich dark soil beside the river was Kemet, the Black Land. The hot desert was Deshret, the Red Land. Most tombs were built out in the desert, where the flood could not reach them.",
          svg: twoLandsSVG()
        },
        {
          say: "So when did all this happen? Here is a ribbon of time. Every step along it is the same number of years. Today is on the right. Slide it back to the pyramids at Giza. They were built about 4,500 years ago. Press See it all to zoom out. In Britain, around the same time, people raised the stones at Stonehenge.",
          draw: function (el) { return drawRibbon(el, { from: -3500, to: 2026, ids: ["giza", "stonehenge", "chichen", "today"], focus: "giza" }); }
        },
        {
          say: "You will meet the Maya later on this journey. Their city of Chichén Itzá flourished about 1,100 years ago.",
          svg: ribbonCompareSVG(),
          predict: {
            q: "Which is closer to today?",
            options: ["Chichén Itzá, the Maya city", "The Giza pyramids", "They are the same distance"],
            correct: 0,
            why: "Chichén Itzá is about 1,100 years back. The Giza pyramids are about 4,500 years back, so they are much further away."
          }
        },
        {
          say: "So remember the chain. The Nile floods. The flood leaves silt. The silt helps crops grow. So people settled beside the river.",
          svg: chainSVG()
        }
      ],
      do: {
        engine: "explain",
        cfg: {
          title: "What happens next?",
          hint: "Think about the flood, the silt and the two lands.",
          cases: [
            {
              story: "Follow the Nile through one year at Giza.",
              slots: [
                { lead: "In summer, the Nile...", a: "rises and floods the fields", w: [{ t: "dries up completely", tag: "river-dries" }, { t: "turns to ice", tag: "climate-mix" }], hint: "The river rose and spilled over its banks." },
                { lead: "When the water goes down, it leaves behind...", a: "rich black silt", w: [{ t: "hot red sand", tag: "sand-confusion" }, { t: "salty mud", tag: "salt-confusion" }], hint: "The dark layer was silt." },
                { lead: "The silt makes the soil...", a: "good for growing crops", w: [{ t: "too wet to ever use", tag: "flood-harmful" }, { t: "good only for building", tag: "soil-use" }], hint: "Silt is a natural fertiliser." },
                { lead: "So most people settled...", a: "beside the river", w: [{ t: "far out in the desert", tag: "desert-living" }, { t: "on the sandy hills", tag: "desert-living" }], hint: "Think about where the water and food were." }
              ]
            },
            {
              story: "The Egyptians used two kinds of land in different ways.",
              slots: [
                { lead: "The fertile land beside the river was called...", a: "Kemet, the Black Land", w: [{ t: "Deshret, the Red Land", tag: "land-swap" }, { t: "Nile, the Blue Land", tag: "colour-guess" }], hint: "Black soil, black land." },
                { lead: "The hot, dry desert was called...", a: "Deshret, the Red Land", w: [{ t: "Kemet, the Black Land", tag: "land-swap" }, { t: "Giza, the Grey Land", tag: "colour-guess" }], hint: "Red sand, red land." },
                { lead: "Farmers worked on the...", a: "black land", w: [{ t: "red land", tag: "land-swap" }, { t: "open sea", tag: "sea-confusion" }], hint: "Farmers needed the silt." },
                { lead: "Tombs were built out in the...", a: "desert, where the flood could not reach", w: [{ t: "fields, where the flood would cover them", tag: "tomb-location" }, { t: "river, on the water", tag: "tomb-location" }], hint: "The flood could damage graves in the valley." }
              ]
            }
          ]
        }
      },
      quiz: [
        {
          q: "What was the dark, rich soil that the flood left behind called?",
          a: "Silt",
          w: [{ t: "Sand", tag: "sand-confusion" }, { t: "Salt", tag: "salt-confusion" }],
          why: "The flood carried rich black silt onto the fields. It acted as a natural fertiliser.",
          src: "NG-NILE-FLOOD"
        },
        {
          q: "Which way does the River Nile flow?",
          a: "North, towards the Mediterranean Sea",
          w: [{ t: "South, away from the sea", tag: "direction-wrong" }, { t: "East, into the desert", tag: "direction-wrong" }],
          why: "The Nile flows north to the Mediterranean Sea. That is an unusual direction for a river.",
          src: "WHE-NILE"
        },
        {
          q: "What did the Egyptians call the fertile land beside the river?",
          a: "Kemet, the Black Land",
          w: [{ t: "Deshret, the Red Land", tag: "land-swap" }, { t: "Nile, the Blue Land", tag: "colour-guess" }],
          why: "Kemet means black land. It is named after the dark soil. Deshret was the red desert.",
          src: "CARNEGIE-NILE"
        },
        {
          q: "About how long ago were the Giza pyramids built?",
          a: "About 4,500 years ago",
          w: [{ t: "About 450 years ago", tag: "time-scale-small" }, { t: "About 45,000 years ago", tag: "time-scale-large" }],
          why: "The Giza pyramids were built some 4,500 years ago.",
          src: "NG-GIZA"
        },
        {
          q: "Why did the Egyptians build most tombs out in the desert?",
          a: "The flood could not reach them, and the dry air kept them safe",
          w: [{ t: "The desert was nearer to the river", tag: "distance-guess" }, { t: "The desert was cooler and wetter than the valley", tag: "climate-guess" }],
          why: "The desert was an ideal place for tombs. The annual flood would not disturb graves, and the dry climate preserved them.",
          src: "CARNEGIE-NILE"
        }
      ]
    }
  ]
});
