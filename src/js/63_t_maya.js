// The Maya (Chichén Itzá). Social studies, non-European society option. Status draft.

function mayaGlyph(n, cx, top) {
  const ink = "#1d2b3a";
  if (n === 0) {
    return '<ellipse cx="' + cx + '" cy="' + (top + 11) + '" rx="20" ry="11" fill="#e8dcc4" stroke="' + ink + '" stroke-width="2.5"/><path d="M' + (cx - 14) + " " + (top + 11) + "H" + (cx + 14) + '" stroke="' + ink + '" stroke-width="2" opacity=".5"/>';
  }
  const bars = Math.floor(n / 5), dots = n % 5;
  let out = "", y = top;
  if (dots) {
    const x0 = cx - (dots - 1) * 15 / 2;
    for (let i = 0; i < dots; i++) out += '<circle cx="' + (x0 + i * 15) + '" cy="' + (y + 7) + '" r="6.5" fill="' + ink + '"/>';
    y += 17;
  }
  for (let b = 0; b < bars; b++) { out += '<rect x="' + (cx - 24) + '" y="' + y + '" width="48" height="10" rx="4" fill="' + ink + '"/>'; y += 15; }
  return out;
}

function mayaGlyphH(n) { return n === 0 ? 22 : (n % 5 ? 17 : 0) + Math.floor(n / 5) * 15; }

// items: [{d:[digits, top to bottom], label}]
function numberPicSVG(items, cap) {
  const cw = 400 / items.length;
  let out = '<svg viewBox="0 0 400 210" role="img" aria-label="' + esc(cap) + '"><rect width="400" height="210" rx="8" fill="#f6ecd0"/>';
  items.forEach(function (it, i) {
    const cx = cw * i + cw / 2;
    let tot = 0;
    it.d.forEach(function (dg) { tot += mayaGlyphH(dg) + 14; });
    let y = Math.max(20, (160 - (tot - 14)) / 2);
    it.d.forEach(function (dg) { out += mayaGlyph(dg, cx, y); y += mayaGlyphH(dg) + 14; });
    if (it.label) out += '<text class="svgt" x="' + cx + '" y="170" text-anchor="middle" style="font-size:20px">' + esc(it.label) + "</text>";
    if (it.sub) out += '<text class="svgt" x="' + cx + '" y="190" text-anchor="middle" style="font-size:14px">' + esc(it.sub) + "</text>";
  });
  return out + "</svg>";
}

function mayaCalendarSVG() {
  const ink = "#1d2b3a";
  let cells = "";
  for (let i = 0; i < 18; i++) cells += '<rect x="' + (14 + i * 20) + '" y="70" width="17" height="30" rx="3" fill="#8bc4a9" stroke="' + ink + '" stroke-width="1.8"/>';
  for (let j = 0; j < 5; j++) cells += '<rect x="' + (14 + 18 * 20 + j * 4) + '" y="70" width="3" height="30" fill="#e8a33a"/>';
  return '<svg viewBox="0 0 400 210" role="img" aria-label="A Maya year: 18 months of 20 days plus 5 extra days"><rect width="400" height="210" rx="8" fill="#f6ecd0"/>' + cells +
    '<text class="svgt" x="190" y="58" text-anchor="middle" style="font-size:17px">18 months of 20 days</text>' +
    '<text class="svgt" x="366" y="120" text-anchor="end" style="font-size:15px">+ 5 extra days</text>' +
    '<text class="svgt" x="200" y="160" text-anchor="middle" style="font-size:20px">18 × 20 = 360, and 360 + 5 = 365</text>' +
    '<text class="svgt" x="200" y="190" text-anchor="middle" style="font-size:15px">The Maya also had a 260-day sacred year</text></svg>';
}

function castilloSVG(state, cap) {
  const ink = "#1d2b3a";
  const low = state !== "noon";
  let out = '<svg viewBox="0 0 400 210" role="img" aria-label="' + esc(cap) + '">' +
    '<rect width="400" height="210" rx="8" fill="' + (low ? "#f5dfc4" : "#eaf4f8") + '"/>' +
    '<circle cx="' + (low ? 352 : 330) + '" cy="' + (low ? 138 : 40) + '" r="14" fill="#f0b429" stroke="' + ink + '" stroke-width="2.5"/>' +
    '<rect x="0" y="172" width="400" height="38" fill="#8fb56a"/>';
  for (let k = 0; k < 4; k++) {
    const w = 260 - k * 40;
    out += '<rect x="' + (200 - w / 2) + '" y="' + (172 - (k + 1) * 26) + '" width="' + w + '" height="26" fill="#d4ccb6" stroke="' + ink + '" stroke-width="2"/>';
  }
  out += '<rect x="170" y="44" width="60" height="24" fill="#c9c1ab" stroke="' + ink + '" stroke-width="2"/><rect x="192" y="52" width="16" height="16" fill="#3a2f2a"/>' +
    '<rect x="180" y="68" width="40" height="104" fill="#bdb59f" stroke="' + ink + '" stroke-width="2"/>';
  for (let y = 78; y < 172; y += 10) out += '<path d="M180 ' + y + "H220" + '" stroke="' + ink + '" stroke-width="1" opacity=".4"/>';
  out += '<ellipse cx="172" cy="164" rx="11" ry="7" fill="#5b7f4a" stroke="' + ink + '" stroke-width="2"/><circle cx="168" cy="162" r="1.8" fill="' + ink + '"/>';
  if (state === "snake") {
    for (let y = 70; y < 160; y += 15) out += '<polygon points="200,' + y + " 220," + (y + 7) + " 200," + (y + 14) + '" fill="#1d2b3a" opacity=".7"/>';
  }
  if (low) out += '<rect width="400" height="172" rx="8" fill="#e8a33a" opacity=".12"/>';
  return out + '<text class="svgt" x="200" y="24" text-anchor="middle" style="font-size:17px">' + esc(cap) + "</text></svg>";
}

function cenoteSVG(rain, cap) {
  const ink = "#1d2b3a";
  let out = '<svg viewBox="0 0 400 210" role="img" aria-label="' + esc(cap) + '"><rect width="400" height="210" rx="8" fill="#eaf4f8"/>' +
    '<rect x="0" y="84" width="400" height="126" fill="#ddd5bd"/><path d="M0 84H400" stroke="#4f9a3a" stroke-width="8"/>';
  [[30, 72], [70, 76], [330, 74], [372, 70]].forEach(function (t) {
    out += '<path d="M' + t[0] + " " + (t[1] + 12) + 'V84" stroke="#6b4e1f" stroke-width="5"/><circle cx="' + t[0] + '" cy="' + t[1] + '" r="13" fill="#4f9a3a" stroke="' + ink + '" stroke-width="2"/>';
  });
  [112, 140, 168].forEach(function (y) { out += '<path d="M0 ' + y + 'H400" stroke="#b9b098" stroke-width="2"/>'; });
  out += '<rect x="90" y="150" width="220" height="32" rx="14" fill="#5fb3e6" stroke="' + ink + '" stroke-width="2"/>' +
    '<rect x="160" y="84" width="80" height="70" fill="#cfe6f2" stroke="' + ink + '" stroke-width="2"/><rect x="160" y="128" width="80" height="26" fill="#5fb3e6"/>' +
    '<text class="svgt" x="200" y="116" text-anchor="middle" style="font-size:15px">Cenote</text>' +
    '<text class="svgt" x="200" y="172" text-anchor="middle" style="font-size:13px;fill:#fbfbf4">Water underground</text>' +
    '<text class="svgt" x="62" y="196" text-anchor="middle" style="font-size:14px">Limestone rock</text>';
  if (rain) {
    [60, 110, 290, 340].forEach(function (x) {
      out += '<path d="M' + x + ' 96V138" stroke="#2f7fc0" stroke-width="3" stroke-dasharray="5 5"/><path d="M' + (x - 6) + " 132L" + x + " 142L" + (x + 6) + ' 132" fill="none" stroke="#2f7fc0" stroke-width="3"/>';
      out += '<path d="M' + x + ' 28Q' + (x - 6) + " 40 " + x + " 44Q" + (x + 6) + " 40 " + x + ' 28Z" fill="#5fb3e6" stroke="' + ink + '" stroke-width="1.5"/>';
    });
  }
  return out + '<text class="svgt" x="200" y="22" text-anchor="middle" style="font-size:17px">' + esc(cap) + "</text></svg>";
}

function maizeFieldSVG(cap) {
  const ink = "#1d2b3a";
  let out = '<svg viewBox="0 0 400 210" role="img" aria-label="' + esc(cap) + '"><rect width="400" height="210" rx="8" fill="#eaf4f8"/>' +
    '<circle cx="360" cy="38" r="15" fill="#f0b429" stroke="' + ink + '" stroke-width="2.5"/><rect x="0" y="166" width="400" height="44" fill="#9c7a52"/>';
  [120, 160, 200, 240, 280, 320, 360].forEach(function (x, i) {
    const h = 70 + (i % 3) * 8;
    out += '<path d="M' + x + " 166V" + (166 - h) + '" stroke="#4f9a3a" stroke-width="4"/>' +
      '<path d="M' + x + " " + (166 - h * 0.5) + "Q" + (x - 22) + " " + (166 - h * 0.7) + " " + (x - 26) + " " + (166 - h * 0.5 + 16) + 'Q' + (x - 10) + " " + (166 - h * 0.5 + 4) + " " + x + " " + (166 - h * 0.5) + 'Z" fill="#6aa84f" stroke="' + ink + '" stroke-width="1.5"/>' +
      '<ellipse cx="' + (x + 7) + '" cy="' + (166 - h * 0.62) + '" rx="5" ry="12" fill="#e5c24a" stroke="' + ink + '" stroke-width="1.8"/>';
  });
  out += personSVG(52, 150, 0);
  return out + '<text class="svgt" x="200" y="24" text-anchor="middle" style="font-size:17px">' + esc(cap) + "</text></svg>";
}

function mayaPeriodsSVG(hi) {
  const ink = "#1d2b3a";
  const x0 = 20, sc = 360 / 1850;
  const X = function (yr) { return x0 + (yr - 200) * sc; };
  const rows = [
    { t: "Classic period cities, AD 250 to 900", a: 250, b: 900, c: "#17856b" },
    { t: "Big southern cities left, about AD 800 to 900", a: 800, b: 900, c: "#c0504d" },
    { t: "Chichén Itzá flourishes, about AD 750 to 1200", a: 750, b: 1200, c: "#c8761f" },
    { t: "Last independent city-state falls, 1697", a: 1697, b: 1697, c: "#7a5aa6" },
    { t: "Millions of Maya people live today", a: 900, b: 2026, c: "#2f5fd0" }
  ];
  let out = '<svg viewBox="0 0 400 210" role="img" aria-label="Timeline of Maya history from AD 250 to today"><rect width="400" height="210" rx="8" fill="#fbfbf4"/>';
  rows.forEach(function (r, i) {
    const y = 12 + i * 33;
    const dim = hi >= 0 && hi !== i ? ' opacity=".4"' : "";
    out += "<g" + dim + '><text class="svgt" x="' + x0 + '" y="' + (y + 11) + '" style="font-size:13px">' + esc(r.t) + "</text>";
    if (r.a === r.b) out += '<circle cx="' + X(r.a) + '" cy="' + (y + 19) + '" r="6" fill="' + r.c + '" stroke="' + ink + '" stroke-width="2"/>';
    else out += '<rect x="' + X(r.a) + '" y="' + (y + 14) + '" width="' + (X(r.b) - X(r.a)) + '" height="10" rx="4" fill="' + r.c + '" stroke="' + ink + '" stroke-width="' + (hi === i ? 3 : 1.5) + '"/>';
    out += "</g>";
  });
  [500, 1000, 1500, 2000].forEach(function (yr) {
    out += '<path d="M' + X(yr) + ' 180V186" stroke="' + ink + '" stroke-width="2"/><text class="svgt" x="' + X(yr) + '" y="201" text-anchor="middle" style="font-size:12px">AD ' + yr + "</text>";
  });
  return out + '<path d="M' + x0 + " 180H" + X(2026) + '" stroke="' + ink + '" stroke-width="2"/></svg>';
}

function mayaCompareSVG() {
  const ink = "#1d2b3a";
  const card = function (x, head, lines, fill) {
    let o = '<rect x="' + x + '" y="12" width="180" height="176" rx="10" fill="' + fill + '" stroke="' + ink + '" stroke-width="2.5"/><text class="svgt" x="' + (x + 90) + '" y="40" text-anchor="middle" style="font-size:19px">' + head + "</text>";
    lines.forEach(function (l, i) { o += '<text class="svgt" x="' + (x + 90) + '" y="' + (70 + i * 22) + '" text-anchor="middle" style="font-size:15px">' + l + "</text>"; });
    return o;
  };
  return '<svg viewBox="0 0 400 210" role="img" aria-label="Egypt and the Maya compared"><rect width="400" height="210" rx="8" fill="#fbfbf4"/>' +
    card(10, "Egypt, Giza", ["Water from the", "Nile and its flood", "", "The Great Pyramid:", "a king's tomb"], "#f3e7bd") +
    card(210, "Maya, Chichén Itzá", ["Water from rain", "and cenotes", "", "El Castillo:", "a temple"], "#d9eee4") +
    '<text class="svgt" x="200" y="204" text-anchor="middle" style="font-size:13px">Two civilisations, two ways of living</text></svg>';
}

defTopic({
  id: "his-maya",
  subject: "social",
  year: 5,
  strand: "Non-European society",
  title: "The Maya",
  status: "draft",
  sources: [
    { id: "NC-Y56-HIS", text: "National Curriculum in England, history: Mayan civilisation c. AD 900 is one of three non-European society options (checked 21 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-history-programmes-of-study/national-curriculum-in-england-history-programmes-of-study" },
    { id: "UNESCO-483", text: "UNESCO World Heritage Centre: Chichén Itzá was one of the greatest Mayan centres of the Yucatán peninsula (checked 21 Dec 2026).", url: "https://whc.unesco.org/en/list/483/" },
    { id: "NASA-CHICHEN", text: "NASA Earth Observatory, Chichén Itzá: the name means the mouth of the well; the Maya were careful observers of the Sun, and on the spring and autumn equinoxes the setting Sun casts triangular shadows that slither down the northern staircase like a snake (checked 21 Dec 2026).", url: "https://science.nasa.gov/earth/earth-observatory/chichen-itza-5349" },
    { id: "EXPLO-CASTILLO", text: "Exploratorium, El Castillo: the snake effect can be seen for a week before and after each equinox as the sun sets; it is not possible to read the minds of the Maya, so it is uncertain whether the effect was planned (checked 21 Dec 2026).", url: "https://annex.exploratorium.edu/ancientobs/chichen/HTML/castillo.html" },
    { id: "GA-CASTILLO", text: "Google Arts and Culture, El Castillo: a step pyramid built by the Maya between the 8th and 12th centuries AD as a temple to the feathered serpent god Kukulkán (checked 21 Dec 2026).", url: "https://artsandculture.google.com/entity/m0667dy" },
    { id: "NG-CHICHEN", text: "National Geographic, Chichén Itzá: a sophisticated urban centre and regional trade hub from about AD 750 to 1200; El Castillo has 365 steps, one for each day of the year (checked 21 Dec 2026).", url: "https://www.nationalgeographic.com/travel/world-heritage/chichen-itza/" },
    { id: "CYARK", text: "CyArk, Chichén Itzá: the name means at the mouth of the well of the Itza and may refer to the deep cenote, a sinkhole sacred to the Maya; after the lowland city-states were abandoned around AD 800 the focus of Maya civilisation shifted north (checked 21 Dec 2026).", url: "https://cyark.org/projects/chichen-itza/in-depth" },
    { id: "NSF-MILPA", text: "Maya milpa study (US National Science Foundation archive): rain is absorbed into the permeable limestone bedrock of the Maya forest, and the milpa cycle is the traditional maize-field farming system (checked 21 Dec 2026).", url: "https://par.nsf.gov/servlets/purl/10597895" },
    { id: "NATURE-MAYA", text: "Nature Index, Ancient Maya societies: agriculture produced maize, beans and squash, and reservoirs, canals and terraces managed water (checked 21 Dec 2026).", url: "https://www.nature.com/nature-index/topics/l4/complex-societal-dynamics-in-ancient-maya-civilizations" },
    { id: "NG-COLLAPSE", text: "National Geographic, What really caused the collapse of the Maya civilization: maize was their staple crop; cities were abandoned over about two centuries (checked 21 Dec 2026).", url: "https://www.nationalgeographic.com/premium/article/mayan-empire-collapse-mystery" },
    { id: "NG-KENNETT", text: "National Geographic, Why the Maya Fell (2012): stalagmites in Belize show repeated, at times extreme, drought from about 660 to 1000, with falling farming output and rising conflict (checked 21 Dec 2026).", url: "https://www.nationalgeographic.com/news/2012/11/121109-maya-civilization-climate-change-belize-science/" },
    { id: "WHE-COLLAPSE", text: "World History Encyclopedia, The Classic Maya Collapse: historians generally settle on a combination of warfare between city-states, overpopulation and drought; some northern cities prospered (checked 21 Dec 2026).", url: "https://www.worldhistory.org/article/759/the-classic-maya-collapse/" },
    { id: "HISTORY-COLLAPSE", text: "History.com, Why the Maya Abandoned Their Cities: by about AD 900 almost all major southern lowland cities had been abandoned; possible reasons include overpopulation, environmental damage, warfare, shifting trade routes and drought (checked 21 Dec 2026).", url: "https://www.history.com/news/why-did-the-maya-abandon-their-cities" },
    { id: "LIVESCIENCE-MAYA", text: "Live Science, Why did the Maya civilization collapse: the Maya are still here; over 7 million Maya live today, and it was the political system that collapsed, not the society (checked 21 Dec 2026).", url: "https://www.livescience.com/why-maya-civilization-collapsed.html" },
    { id: "MAA-CYCLES", text: "Mathematical Association of America, Maya Cycles of Time: the Maya used a base 20 number system, a 260-day sacred year and a 365-day year of eighteen months of 20 days plus a 5-day month (checked 21 Dec 2026).", url: "https://www.maa.org/book/export/html/117893" },
    { id: "WIKI-NUMERALS", text: "Wikipedia, Maya numerals (secondary source, to be confirmed by a second reviewer): a base 20 system with three symbols: zero (a shell), one (a dot) and five (a bar) (checked 21 Dec 2026).", url: "https://en.wikipedia.org/wiki/Maya_numerals" },
    { id: "WHE-GIZA", text: "World History Encyclopedia: the Great Pyramid of Giza was built about 2560 BCE as the tomb of Pharaoh Khufu (checked 21 Dec 2026).", url: "https://www.worldhistory.org/Great_Pyramid_of_Giza/" }
  ],
  levels: [
    {
      n: 1,
      think: "place",
      skill: "place-and-cause",
      lesson: [
        {
          say: "Welcome to Chichén Itzá, a great Maya city in Mexico. It stands on the Yucatán Peninsula, about 1,100 years ago. The tall pyramid is called El Castillo.",
          svg: castilloSVG("noon", "Chichén Itzá")
        },
        {
          say: "When was that? Here is the ribbon of time again. Today is on the right. Slide back to Chichén Itzá, about AD 900. Press See it all to compare it with the Giza pyramids.",
          draw: function (el) { return drawRibbon(el, { from: -3500, to: 2026, ids: ["giza", "stonehenge", "chichen", "today"], focus: "chichen" }); }
        },
        {
          say: "Think about the Egypt you visited. The Giza pyramids are much older.",
          svg: ribbonCompareSVG(),
          predict: {
            q: "Which is closer to today?",
            options: ["Chichén Itzá, the Maya city", "The Giza pyramids", "They are the same distance"],
            correct: 0,
            why: "Chichén Itzá is about 1,100 years back. The Giza pyramids are about 4,500 years back."
          }
        },
        {
          say: "Now water. Rain falls on the Maya land. The ground is limestone rock.",
          svg: cenoteSVG(false, "Rain falls on limestone"),
          reveal: cenoteSVG(true, "The rain soaks into the rock"),
          predict: {
            q: "Where does the rain go?",
            options: ["It soaks down into the rock", "It runs away in big rivers", "It stays on the top in a layer"],
            correct: 0,
            why: "Rain is absorbed into the limestone. Some of it collects as water underground."
          }
        },
        {
          say: "In places the roof of the rock falls in, and a deep hole opens up. It is called a cenote. The Maya thought the great cenote at Chichén Itzá was sacred. The city's name means at the mouth of the well.",
          svg: cenoteSVG(true, "A cenote reaches the water"),
          predict: {
            q: "What does the name Chichén Itzá mean?",
            options: ["At the mouth of the well", "The city of the sun", "The great pyramid"],
            correct: 0,
            why: "Chichén Itzá means at the mouth of the well of the Itza. It may point to the sacred cenote."
          }
        },
        {
          say: "Maya farmers grew maize, which we also call corn. It was their staple crop. They also grew beans and squash.",
          svg: maizeFieldSVG("A maize field"),
          predict: {
            q: "What was the Maya staple crop?",
            options: ["Maize", "Rice", "Potatoes"],
            correct: 0,
            why: "Maize was the staple, the main food, of the Maya."
          }
        },
        {
          say: "So remember the chain. The rain soaks into the rock. People use cenotes and stored water. Farmers grow maize. The cities can grow.",
          svg: chainSVG(["Rain soaks into the rock", "Cenotes and stores give water", "Farmers grow maize", "The cities can grow"])
        }
      ],
      do: {
        engine: "explain",
        cfg: {
          title: "What happens next?",
          hint: "Think about rain, limestone and maize.",
          cases: [
            {
              story: "Follow the rain at Chichén Itzá.",
              slots: [
                { lead: "When rain falls on limestone...", a: "it soaks into the ground", w: [{ t: "it forms a big river", tag: "river-guess" }, { t: "it freezes solid", tag: "climate-mix" }], hint: "Limestone lets water soak in." },
                { lead: "A deep natural hole with water in it is a...", a: "cenote", w: [{ t: "delta", tag: "word-mix" }, { t: "volcano", tag: "word-mix" }], hint: "Chichén Itzá means mouth of the well." },
                { lead: "The Maya treated the great cenote as...", a: "sacred", w: [{ t: "a rubbish pit", tag: "use-guess" }, { t: "a place to forget", tag: "use-guess" }], hint: "It may be why the city has its name." },
                { lead: "The name Chichén Itzá means...", a: "at the mouth of the well", w: [{ t: "at the mouth of the river", tag: "river-guess" }, { t: "at the top of the pyramid", tag: "use-guess" }], hint: "Think about the cenote." }
              ]
            },
            {
              story: "Where and when was the Maya city?",
              slots: [
                { lead: "Chichén Itzá is in...", a: "Mexico, on the Yucatán Peninsula", w: [{ t: "Egypt, beside the Nile", tag: "place-swap" }, { t: "England, near Stonehenge", tag: "place-swap" }], hint: "Think of the globe you landed on." },
                { lead: "It flourished about...", a: "1,100 years ago", w: [{ t: "4,500 years ago", tag: "time-scale-large" }, { t: "100 years ago", tag: "time-scale-small" }], hint: "Look at the ribbon of time." },
                { lead: "Compared with Giza, it is...", a: "much closer to today", w: [{ t: "much further back", tag: "time-direction" }, { t: "exactly the same distance", tag: "time-direction" }], hint: "Giza is about 4,500 years back." },
                { lead: "The staple crop was...", a: "maize", w: [{ t: "wheat", tag: "crop-guess" }, { t: "rice", tag: "crop-guess" }], hint: "Also called corn." }
              ]
            }
          ]
        }
      },
      quiz: [
        {
          q: "What does the name Chichén Itzá mean?",
          a: "At the mouth of the well",
          w: [{ t: "The city of the sun", tag: "name-guess" }, { t: "The great pyramid", tag: "name-guess" }],
          why: "Chichén Itzá means at the mouth of the well of the Itza, which may refer to the sacred cenote.",
          src: "CYARK"
        },
        {
          q: "What happens to rain that falls on the limestone ground?",
          a: "It soaks into the rock",
          w: [{ t: "It flows away in a big river", tag: "river-guess" }, { t: "It turns into sand", tag: "sand-confusion" }],
          why: "Rain is absorbed into the limestone, so there is little water on the surface.",
          src: "NSF-MILPA"
        },
        {
          q: "What was the Maya staple crop?",
          a: "Maize",
          w: [{ t: "Wheat", tag: "crop-guess" }, { t: "Rice", tag: "crop-guess" }],
          why: "Maize, also called corn, was the Maya's staple crop.",
          src: "NG-COLLAPSE"
        },
        {
          q: "About how long ago was Chichén Itzá a great city?",
          a: "About 1,100 years ago",
          w: [{ t: "About 4,500 years ago", tag: "time-scale-large" }, { t: "About 100 years ago", tag: "time-scale-small" }],
          why: "Chichén Itzá flourished around AD 900, about 1,100 years ago. Giza is much older.",
          src: "NG-CHICHEN"
        },
        {
          q: "Where is Chichén Itzá?",
          a: "On the Yucatán Peninsula, in Mexico",
          w: [{ t: "Beside the Nile, in Egypt", tag: "place-swap" }, { t: "Near Stonehenge, in England", tag: "place-swap" }],
          why: "Chichén Itzá is on the Yucatán Peninsula in Mexico.",
          src: "NASA-CHICHEN"
        }
      ]
    },
    {
      n: 2,
      think: "apply",
      skill: "number-and-calendar",
      lesson: [
        {
          say: "The Maya were skilled with numbers. They wrote them with just three symbols. A shell means zero. A dot means one. A bar means five.",
          svg: numberPicSVG([{ d: [0], label: "0", sub: "shell" }, { d: [1], label: "1", sub: "dot" }, { d: [5], label: "5", sub: "bar" }], "The Maya number symbols")
        },
        {
          say: "To read a number, add up the bars and the dots. Look at this one.",
          svg: numberPicSVG([{ d: [7] }], "A bar with two dots"),
          reveal: numberPicSVG([{ d: [7], label: "7" }], "A bar with two dots is 7"),
          predict: {
            q: "What number is a bar with two dots?",
            options: ["7", "6", "52"],
            correct: 0,
            why: "A bar is 5 and each dot is 1, so 5 + 2 = 7."
          }
        },
        {
          say: "The Maya counted in twenties. After 19 they started a new place above. The bottom place counts ones. The place above it counts twenties.",
          svg: numberPicSVG([{ d: [1, 0] }], "A dot above a shell"),
          reveal: numberPicSVG([{ d: [1, 0], label: "20" }], "A dot above a shell is 20"),
          predict: {
            q: "What number is a dot above a shell?",
            options: ["20", "1", "21"],
            correct: 0,
            why: "The dot is one twenty, and the shell is no ones. So the number is 20."
          }
        },
        {
          say: "Now try a harder one. The top place has two dots. The bottom place has three dots.",
          svg: numberPicSVG([{ d: [2, 3] }], "Two dots above three dots"),
          reveal: numberPicSVG([{ d: [2, 3], label: "43" }], "Two dots above three dots is 43"),
          predict: {
            q: "What number is that?",
            options: ["43", "23", "5"],
            correct: 0,
            why: "Two twenties make 40, and three ones make 3. So the number is 43."
          }
        },
        {
          say: "The Maya also counted days. They had a 365-day year of eighteen months of 20 days, and a short month of five extra days. They had a 260-day sacred year as well.",
          svg: mayaCalendarSVG()
        }
      ],
      do: {
        engine: "sort",
        cfg: {
          title: "What is the number?",
          prompt: "Tap a Maya number. Then tap its value.",
          afterPick: "Now tap the number it stands for.",
          afterPick0: "Tap a Maya number first.",
          hint: "A bar is 5. A dot is 1. A shell is 0.",
          bins: [{ id: "n0", label: "0" }, { id: "n5", label: "5" }, { id: "n7", label: "7" }, { id: "n10", label: "10" }],
          items: [
            { id: "shell", label: "Shell", icon: "n0", bin: "n0" },
            { id: "onebar", label: "One bar", icon: "n5", bin: "n5" },
            { id: "bardots", label: "Bar and two dots", icon: "n7", bin: "n7" },
            { id: "twobars", label: "Two bars", icon: "n10", bin: "n10" }
          ]
        }
      },
      quiz: [
        {
          q: "What does a bar stand for in Maya numbers?",
          a: "Five",
          w: [{ t: "One", tag: "dot-bar-swap" }, { t: "Ten", tag: "number-guess" }],
          why: "A dot is one and a bar is five.",
          src: "WIKI-NUMERALS"
        },
        {
          q: "What does a dot stand for in Maya numbers?",
          a: "One",
          w: [{ t: "Five", tag: "dot-bar-swap" }, { t: "Twenty", tag: "number-guess" }],
          why: "A dot is one and a bar is five.",
          src: "WIKI-NUMERALS"
        },
        {
          q: "The Maya counted in groups of which number?",
          a: "Twenty",
          w: [{ t: "Ten, like us", tag: "decimal-mix" }, { t: "Twelve", tag: "number-guess" }],
          why: "The Maya used a base 20 number system.",
          src: "MAA-CYCLES"
        },
        {
          q: "What did the shell symbol stand for?",
          a: "Zero",
          w: [{ t: "Ten", tag: "number-guess" }, { t: "Twenty", tag: "number-guess" }],
          why: "A shell stood for zero, which held an empty place in a number.",
          src: "WIKI-NUMERALS"
        },
        {
          q: "How was the Maya 365-day year made up?",
          a: "Eighteen months of 20 days, and five extra days",
          w: [{ t: "Twelve months of 30 days, and five extra days", tag: "calendar-swap" }, { t: "Ten months of 36 days", tag: "number-guess" }],
          why: "The Maya year had eighteen months of 20 days. A short month of five days finished it.",
          src: "MAA-CYCLES"
        },
        {
          q: "What does the name Chichén Itzá mean?",
          a: "At the mouth of the well",
          w: [{ t: "The city of the sun", tag: "name-guess" }, { t: "The great pyramid", tag: "name-guess" }],
          why: "Chichén Itzá means at the mouth of the well of the Itza.",
          src: "CYARK",
          spiral: true
        }
      ]
    },
    {
      n: 3,
      think: "predict",
      skill: "sky-and-shadow",
      lesson: [
        {
          say: "Back to the big pyramid. The Maya built El Castillo sometime between about AD 700 and AD 1200. It was a temple to Kukulkán, the feathered serpent god.",
          svg: castilloSVG("noon", "El Castillo, a temple")
        },
        {
          say: "Count the steps. There is a stairway up each of the four sides.",
          svg: castilloSVG("noon", "El Castillo"),
          predict: {
            q: "How many steps does El Castillo have in all?",
            options: ["365, one for each day of the year", "52", "260"],
            correct: 0,
            why: "El Castillo has 365 steps, one for each day of the year."
          }
        },
        {
          say: "Twice a year something special happens here. The Sun sets at a low angle and its light and shadow make a pattern. People travel from far away to see it.",
          svg: castilloSVG("noon", "A special day at El Castillo"),
          predict: {
            q: "When does the snake of shadow appear?",
            options: ["Twice a year, at the spring and autumn equinoxes", "Every single afternoon", "Only on the shortest day"],
            correct: 0,
            why: "The shadow snake appears around the spring and autumn equinoxes."
          }
        },
        {
          say: "The Sun sinks low in the sky.",
          svg: castilloSVG("low", "The Sun sinks low"),
          reveal: castilloSVG("snake", "A snake of shadow"),
          predict: {
            q: "What time of day is the snake of shadow seen?",
            options: ["Late afternoon, as the Sun sets", "At sunrise", "At midnight"],
            correct: 0,
            why: "As the equinox Sun sets, triangles of shadow slide down the stairway. They look like a snake."
          }
        },
        {
          say: "Did the Maya plan it? Many experts think so. But nobody can read the minds of people who lived 1,000 years ago.",
          svg: castilloSVG("snake", "Planned or a happy accident?"),
          predict: {
            q: "Which statement is the most careful?",
            options: ["Many experts think it was planned, but we cannot be sure", "It was certainly planned, with no doubt at all", "It was certainly an accident"],
            correct: 0,
            why: "Good historians say how sure they are. We cannot read the minds of the Maya, so we say it is likely, not certain."
          }
        },
        {
          say: "Let us join the clues up.",
          svg: chainSVG(["The Maya watched the Sun closely", "El Castillo lines up with the Sun", "A snake of shadow appears", "Thousands watch it today"])
        }
      ],
      do: {
        engine: "predict",
        cfg: {
          title: "Predict the shadow",
          beats: [
            {
              say: "It is midday on the spring equinox. The Sun is high in the sky.",
              svg: castilloSVG("noon", "Midday"),
              reveal: castilloSVG("noon", "No snake at midday"),
              predict: {
                q: "Will the snake of shadow be on the stairs?",
                options: ["No. The Sun is too high", "Yes, the snake is always there", "Yes, but only at night"],
                correct: 0,
                why: "The snake appears only when the Sun is low, in the late afternoon."
              }
            },
            {
              say: "It is late afternoon on the autumn equinox. The Sun is low.",
              svg: castilloSVG("low", "Late afternoon"),
              reveal: castilloSVG("snake", "The snake of shadow"),
              predict: {
                q: "What will happen on the stairway?",
                options: ["Triangles of shadow slide down like a snake", "The stairs glow green", "Nothing at all"],
                correct: 0,
                why: "The low Sun casts a line of triangular shadows that look like a snake."
              }
            },
            {
              say: "It is three days before the equinox.",
              svg: castilloSVG("low", "Three days before"),
              reveal: castilloSVG("snake", "Still a snake of shadow"),
              predict: {
                q: "Can people still see the snake?",
                options: ["Yes, it can be seen for about a week before and after", "No, only on the exact minute of the day", "No, never again that year"],
                correct: 0,
                why: "The effect can be seen for about a week before and after each equinox."
              }
            }
          ]
        }
      },
      quiz: [
        {
          q: "How many steps does El Castillo have?",
          a: "365, one for each day of the year",
          w: [{ t: "52, one for each week", tag: "number-guess" }, { t: "260, like the sacred year", tag: "number-guess" }],
          why: "El Castillo has 365 steps, one for each day.",
          src: "NG-CHICHEN"
        },
        {
          q: "When does the snake of shadow appear on El Castillo?",
          a: "Around the spring and autumn equinoxes",
          w: [{ t: "Every afternoon of the year", tag: "season-guess" }, { t: "Only on the shortest day", tag: "solstice-confuse" }],
          why: "The Sun sets on the pyramid's corners at the equinoxes and makes the snake of shadow.",
          src: "NASA-CHICHEN"
        },
        {
          q: "At what time of day is the snake of shadow seen?",
          a: "Late afternoon, as the Sun sets",
          w: [{ t: "At sunrise", tag: "time-guess" }, { t: "At midnight", tag: "time-guess" }],
          why: "It appears as the equinox Sun sets.",
          src: "EXPLO-CASTILLO"
        },
        {
          q: "Which statement shows careful thinking about whether the Maya planned the shadow?",
          a: "It may well have been planned, but we cannot be certain",
          w: [{ t: "It was definitely planned. There is no doubt", tag: "overclaim" }, { t: "It was definitely a pure accident", tag: "overclaim" }],
          why: "Nobody can read the minds of the people who built it, so we say how likely it is. We do not claim to be sure.",
          src: "EXPLO-CASTILLO"
        },
        {
          q: "What number is a bar with three dots?",
          a: "Eight",
          w: [{ t: "Three", tag: "dot-bar-swap" }, { t: "Fifteen", tag: "number-guess" }],
          why: "A bar is 5 and three dots are 3, so 5 + 3 = 8.",
          src: "WIKI-NUMERALS",
          spiral: true
        }
      ]
    },
    {
      n: 4,
      think: "evidence",
      skill: "weigh-evidence",
      lesson: [
        {
          say: "You may hear that the Maya mysteriously vanished. A good historian checks the evidence. Here is a timeline of the Maya from AD 250 to today.",
          svg: mayaPeriodsSVG(-1)
        },
        {
          say: "Around AD 800 to 900, the big cities in the south were left. Most of their people moved on.",
          svg: mayaPeriodsSVG(1),
          reveal: mayaPeriodsSVG(2),
          predict: {
            q: "What happened to Maya civilisation after the southern cities were left?",
            options: ["Cities in the north, such as Chichén Itzá, kept on growing", "Every Maya person vanished", "The Maya sailed away"],
            correct: 0,
            why: "The centre of Maya civilisation shifted north. Chichén Itzá flourished while the south emptied."
          }
        },
        {
          say: "Why were the southern cities left? Experts think there were several causes working together. Scientists read rain records in cave stalagmites in Belize. They show repeated droughts from about AD 660 to 1000.",
          svg: mayaPeriodsSVG(0),
          predict: {
            q: "How many causes do experts suggest?",
            options: ["Several, such as drought, war and too many people for the land", "Only one, a single drought", "Nobody has any idea"],
            correct: 0,
            why: "Historians generally settle on a mix of warfare, overpopulation and drought."
          }
        },
        {
          say: "The Maya did not disappear. Millions of Maya people live today, in Mexico and nearby countries.",
          svg: mayaPeriodsSVG(4),
          predict: {
            q: "Are there Maya people alive today?",
            options: ["Yes, millions of them", "No, they all died out", "Only a handful"],
            correct: 0,
            why: "Over seven million Maya people live today. It was the political system of the southern cities that collapsed, not the whole society."
          }
        },
        {
          say: "So a good historian says the cities fell for many reasons, in different places and at different times. The Maya people and their culture carried on.",
          svg: mayaPeriodsSVG(-1)
        }
      ],
      do: {
        engine: "claim",
        cfg: {
          title: "Check the claim",
          questions: [
            {
              story: "Ana says: The Maya all disappeared, so nobody is left today.",
              q: "Is Ana right?",
              a: "No. Millions of Maya people live today",
              w: [{ t: "Yes. Their cities are empty, so they must be gone", tag: "ruins-mean-gone" }, { t: "Yes. The last Maya person died in AD 900", tag: "date-confusion" }],
              why: "Empty ruins do not mean everyone left. Over seven million Maya live today.",
              src: "LIVESCIENCE-MAYA"
            },
            {
              story: "Ben says: One big drought caused everything. Nothing else mattered.",
              q: "Is Ben right?",
              a: "No. Experts point to drought, war and too many people together",
              w: [{ t: "Yes. Experts agree it was only drought", tag: "single-cause" }, { t: "Yes. It was only one famous battle", tag: "single-cause" }],
              why: "Historians generally settle on a mix of causes, not a single one.",
              src: "WHE-COLLAPSE"
            },
            {
              story: "Cara says: When the southern cities were left in AD 900, Maya civilisation was finished.",
              q: "Is Cara right?",
              a: "No. Northern cities such as Chichén Itzá kept on growing",
              w: [{ t: "Yes. Chichén Itzá was left at the same time", tag: "cities-same-time" }, { t: "Yes. Nothing was ever built after AD 900", tag: "ended-everywhere" }],
              why: "The centre of Maya civilisation shifted north, and Chichén Itzá flourished until about AD 1200.",
              src: "CYARK"
            }
          ]
        }
      },
      quiz: [
        {
          q: "When were most of the big southern Maya cities left?",
          a: "Between about AD 800 and 900",
          w: [{ t: "About 100 years ago", tag: "time-scale-small" }, { t: "About 4,500 years ago", tag: "time-scale-large" }],
          why: "By around AD 900, almost all the major southern lowland cities had been abandoned.",
          src: "HISTORY-COLLAPSE"
        },
        {
          q: "Which causes do experts suggest for the fall of the southern cities?",
          a: "Drought, war and too many people for the land",
          w: [{ t: "Only the arrival of the Spanish", tag: "date-confusion" }, { t: "Only one enormous flood", tag: "single-cause" }],
          why: "The Spanish arrived hundreds of years later. Historians point to warfare, overpopulation and drought.",
          src: "WHE-COLLAPSE"
        },
        {
          q: "What did scientists study in Belize to read old rain records?",
          a: "Stalagmites in caves",
          w: [{ t: "Maya weather diaries", tag: "source-guess" }, { t: "Old Spanish coins", tag: "source-guess" }],
          why: "Stalagmites in Belize show repeated drought from about AD 660 to 1000.",
          src: "NG-KENNETT"
        },
        {
          q: "Where did Maya civilisation keep growing after about AD 800?",
          a: "In the north, in cities such as Chichén Itzá",
          w: [{ t: "Nowhere. It ended everywhere at once", tag: "ended-everywhere" }, { t: "In the same big southern cities", tag: "cities-same-time" }],
          why: "The focus of Maya civilisation shifted north to the Yucatán Peninsula.",
          src: "CYARK"
        },
        {
          q: "What does the shell symbol mean in Maya numbers?",
          a: "Zero",
          w: [{ t: "Ten", tag: "number-guess" }, { t: "Twenty", tag: "number-guess" }],
          why: "A shell stood for zero.",
          src: "WIKI-NUMERALS",
          spiral: true
        }
      ]
    },
    {
      n: 5,
      think: "connect",
      skill: "system-of-life",
      lesson: [
        {
          say: "Now let us join it all up. Think about how big Maya cities could stand in a forest on limestone, with so little water on the surface.",
          svg: cenoteSVG(true, "Water under the forest")
        },
        {
          say: "The Maya built reservoirs, canals and terraces to manage water. They also used cenotes.",
          svg: cenoteSVG(true, "Cenotes and stores"),
          predict: {
            q: "How did Maya cities get the water they needed?",
            options: ["They stored water and used cenotes", "They carried it from the sea each day", "They did not need any water"],
            correct: 0,
            why: "Maya cities used reservoirs, canals and cenotes to manage their water."
          }
        },
        {
          say: "Farmers grew maize, beans and squash. Their maize fields and the farming cycle around them are called the milpa.",
          svg: maizeFieldSVG("A milpa field"),
          predict: {
            q: "What was the milpa?",
            options: ["A maize field, grown in a cycle", "A kind of pyramid", "A type of boat"],
            correct: 0,
            why: "The word milpa is used for a maize field and for the farming cycle around it."
          }
        },
        {
          say: "Compare Chichén Itzá with the Egypt you visited. Both used great buildings and clever ideas to live in difficult places.",
          svg: mayaCompareSVG(),
          predict: {
            q: "What was one big difference?",
            options: ["El Castillo was a temple, while the Great Pyramid was a king's tomb", "Both were tombs for kings", "Both stood beside a big river"],
            correct: 0,
            why: "El Castillo was a temple to the god Kukulkán. The Great Pyramid of Giza was the tomb of Pharaoh Khufu."
          }
        },
        {
          say: "So the whole story joins up.",
          svg: chainSVG(["Rain soaks into the rock", "People store water and farm maize", "Food supports big cities", "Cities grow with temples and trade"])
        }
      ],
      do: {
        engine: "explain",
        cfg: {
          title: "Join it up",
          hint: "Think about water, maize, numbers and the Sun.",
          cases: [
            {
              story: "How did the Maya live in the rainforest?",
              slots: [
                { lead: "Rain falls and then...", a: "soaks into the limestone", w: [{ t: "flows to the sea in big rivers", tag: "river-guess" }, { t: "all freezes", tag: "climate-mix" }], hint: "Think about the rock." },
                { lead: "To have water, cities used...", a: "cenotes and stored water", w: [{ t: "a flooding river, as in Egypt", tag: "egypt-mix" }, { t: "water carried from the sea", tag: "water-guess" }], hint: "Remember the reservoirs and the wells." },
                { lead: "Along with maize, farmers grew beans and...", a: "squash", w: [{ t: "rice", tag: "crop-guess" }, { t: "tea", tag: "crop-guess" }], hint: "The three crops were maize, beans and squash." },
                { lead: "The staple crop was...", a: "maize", w: [{ t: "wheat", tag: "crop-guess" }, { t: "potatoes", tag: "crop-guess" }], hint: "Also called corn." }
              ]
            },
            {
              story: "How did the Maya count and watch the sky?",
              slots: [
                { lead: "Maya numbers counted in...", a: "twenties", w: [{ t: "tens", tag: "decimal-mix" }, { t: "twelves", tag: "number-guess" }], hint: "They were base 20." },
                { lead: "The shell stood for...", a: "zero", w: [{ t: "one", tag: "dot-bar-swap" }, { t: "twenty", tag: "number-guess" }], hint: "It held an empty place." },
                { lead: "The snake of shadow appears around the...", a: "spring and autumn equinoxes", w: [{ t: "shortest and longest days", tag: "solstice-confuse" }, { t: "middle of every day", tag: "season-guess" }], hint: "It happens twice a year." },
                { lead: "Whether the Maya planned it is...", a: "likely, but not certain", w: [{ t: "proved beyond doubt", tag: "overclaim" }, { t: "definitely an accident", tag: "overclaim" }], hint: "Nobody can read their minds." }
              ]
            }
          ]
        }
      },
      quiz: [
        {
          q: "Why was water short on the surface in the Maya forest?",
          a: "Rain sinks into the limestone rock",
          w: [{ t: "A big river flooded every year", tag: "egypt-mix" }, { t: "The sea covered the land", tag: "water-guess" }],
          why: "Rain is absorbed into the permeable limestone, so people used cenotes and stores of water.",
          src: "NSF-MILPA"
        },
        {
          q: "Which crops did Maya farmers grow?",
          a: "Maize, beans and squash",
          w: [{ t: "Wheat, rice and tea", tag: "crop-guess" }, { t: "Potatoes, oats and barley", tag: "crop-guess" }],
          why: "Maya agriculture produced maize, beans and squash.",
          src: "NATURE-MAYA"
        },
        {
          q: "What was El Castillo?",
          a: "A temple to the god Kukulkán",
          w: [{ t: "A tomb for a king", tag: "tomb-temple-mix" }, { t: "A market stall", tag: "use-guess" }],
          why: "El Castillo was a temple to Kukulkán, the feathered serpent god. The Great Pyramid at Giza was a king's tomb.",
          src: "GA-CASTILLO"
        },
        {
          q: "What is a good way to describe the Maya today?",
          a: "Millions of Maya people live today",
          w: [{ t: "They have all vanished", tag: "ruins-mean-gone" }, { t: "Only a few families remain", tag: "ruins-mean-gone" }],
          why: "Over seven million Maya live today. It was the political system of the southern cities that collapsed.",
          src: "LIVESCIENCE-MAYA",
          spiral: true
        },
        {
          q: "When does the snake of shadow appear on El Castillo?",
          a: "Around the spring and autumn equinoxes",
          w: [{ t: "Every afternoon of the year", tag: "season-guess" }, { t: "Only on the shortest day", tag: "solstice-confuse" }],
          why: "The setting Sun makes the snake of shadow around the equinoxes.",
          src: "NASA-CHICHEN",
          spiral: true
        },
        {
          q: "What was the Great Pyramid of Giza built as?",
          a: "A tomb for Pharaoh Khufu",
          w: [{ t: "A temple to the god Kukulkán", tag: "tomb-temple-mix" }, { t: "A well for water", tag: "use-guess" }],
          why: "The Great Pyramid of Giza was built as the tomb of Pharaoh Khufu.",
          src: "WHE-GIZA"
        }
      ]
    }
  ]
});
