// Ancient Egypt, levels 8 and 9: What did Egyptians believe? How was a mummy made? Code-drawn sketches. Every claim has a source in the topic's list.

function belSky(cap) {
  return kScene(cap, "#a9d3ef", "#f8e6b8") + '<rect x="0" y="168" width="400" height="42" fill="#e3c98c"/>';
}

function raBoatSVG(night) {
  const ink = "#1d2b3a";
  let s = night ? kScene("Night: Ra sails through the underworld", "#1d2b4a", "#3a3f66") : belSky("Day: Ra sails across the sky");
  if (night) s += '<rect x="0" y="150" width="400" height="60" fill="#2b2a3f"/>';
  s += '<path id="raP" d="' + (night ? "M30 186Q200 172 370 186" : "M30 160Q200 -20 370 160") + '" fill="none" stroke="' + (night ? "#7d84b8" : "#ffffff") + '" stroke-width="2" stroke-dasharray="4 6" opacity=".7"/>';
  s += '<g class="mride" data-path="#raP" data-ms="9000" data-loop="1" data-rest="0.5"><g transform="translate(200,' + (night ? 178 : 62) + ')">' +
    '<circle cx="0" cy="-16" r="13" fill="#f0b429" stroke="' + ink + '" stroke-width="2"/>' +
    '<path d="M-24 0Q0 14 24 0L18 -6H-18Z" fill="#8a5a33" stroke="' + ink + '" stroke-width="2" stroke-linejoin="round"/></g></g>';
  if (night) s += '<g data-at="Apophis" data-rise="10"><path d="M300 170q14-26 28-6t28-8" fill="none" stroke="#b3342a" stroke-width="6" stroke-linecap="round"/><circle cx="356" cy="156" r="5" fill="#b3342a"/></g>';
  return s + kCap(night ? "At night Ra travels the underworld" : "By day Ra sails across the sky");
}

function godCardsSVG() {
  const ink = "#1d2b3a";
  let s = kScene("Three important gods", "#f8e6b8", "#fdf3d8");
  const cards = [
    { x: 24, c: "#f0b429", n: "Ra", d: "sun god", art: '<circle cx="0" cy="-8" r="22" fill="#f0b429" stroke="' + ink + '" stroke-width="2"/><path d="M-6 -22l6-9 6 9" fill="none" stroke="' + ink + '" stroke-width="2"/><path d="M-30 14Q0 30 30 14L24 4H-24Z" fill="#8a5a33" stroke="' + ink + '" stroke-width="2"/>' },
    { x: 146, c: "#2b3a52", n: "Anubis", d: "god of embalming", art: '<path d="M-14 24V2Q-14 -14 0 -14Q14 -14 14 2V24Z" fill="#2b3a52" stroke="' + ink + '" stroke-width="2"/><path d="M-12 -12L-16 -34L-4 -20ZM12 -12L16 -34L4 -20Z" fill="#2b3a52" stroke="' + ink + '" stroke-width="2"/><path d="M-6 -14Q0 -26 6 -14L10 -4H-10Z" fill="#2b3a52" stroke="' + ink + '" stroke-width="2"/>' },
    { x: 268, c: "#5a9a5a", n: "Osiris", d: "judge of the dead", art: '<path d="M-14 24V2Q-14 -14 0 -14Q14 -14 14 2V24Z" fill="#f2ead6" stroke="' + ink + '" stroke-width="2"/><circle cx="0" cy="-20" r="10" fill="#5a9a5a" stroke="' + ink + '" stroke-width="2"/><path d="M-6 -28Q0 -50 6 -28Z" fill="#f6f0dc" stroke="' + ink + '" stroke-width="2"/>' }
  ];
  cards.forEach(function (c, i) {
    s += '<g data-seq="' + i + '/3" data-rise="10" data-ms="700"><rect x="' + c.x + '" y="52" width="108" height="140" rx="10" fill="#fbfbf4" stroke="' + ink + '" stroke-width="2"/>' +
      '<g transform="translate(' + (c.x + 54) + ',112)">' + c.art + "</g>" +
      '<text class="svgt" x="' + (c.x + 54) + '" y="164" text-anchor="middle" style="font-size:16px">' + c.n + '</text><text class="svgt" x="' + (c.x + 54) + '" y="182" text-anchor="middle" style="font-size:12px">' + c.d + "</text></g>";
  });
  return s + kCap("Three important gods");
}

function weighSVG(step) {
  const ink = "#1d2b3a";
  const tilt = step === 1 ? -8 : step === 2 ? -4 : step === 3 ? -8 : 0;
  let s = kScene("Weighing of the heart", "#f8e6b8", "#fdf3d8") + '<rect x="0" y="176" width="400" height="34" fill="#e3c98c"/>';
  s += '<path d="M200 176V70" stroke="#6b4a2f" stroke-width="6"/><g transform="rotate(' + tilt + ' 200 70)"><path d="M110 70H290" stroke="#6b4a2f" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M110 70L96 118H124ZM290 70L276 118H304Z" fill="none" stroke="' + ink + '" stroke-width="1.4"/><path d="M92 120Q110 134 128 120Z" fill="#c9a46b" stroke="' + ink + '" stroke-width="2"/><path d="M272 120Q290 134 308 120Z" fill="#c9a46b" stroke="' + ink + '" stroke-width="2"/>';
  if (step >= 1) s += '<path d="M110 118C98 112 98 98 110 100C122 98 122 112 110 118Z" fill="#b3342a" stroke="' + ink + '" stroke-width="1.6" data-rise="10" data-ms="600"/>';
  if (step >= 2) s += '<g data-rise="10" data-ms="600"><path d="M290 118C284 100 292 92 296 84C296 98 298 108 290 118Z" fill="#f6f0dc" stroke="' + ink + '" stroke-width="1.6"/></g>';
  s += "</g>";
  if (step === 3) s += '<path d="M60 176q10-18 20 0t20 0" fill="none" stroke="#8a6a3a" stroke-width="3"/>' + '<g data-rise="10" data-ms="700"><path d="M150 176V150Q150 138 162 138H250Q262 138 262 150V176Z" fill="#6b5a2f" stroke="' + ink + '" stroke-width="2"/><text class="svgt" x="206" y="162" text-anchor="middle" style="font-size:13px">Ammit waits</text></g>';
  s += kFigure(46, 192, 0.8, { robe: "#2b3a52", trim: "#c8432f", pose: "hold" }) + kFigure(354, 192, 0.8, { dir: -1, skin: "#5a9a5a", robe: "#f2ead6", trim: "#2f7a9a" });
  const caps = ["The heart goes on one side of the scales.", "The feather of Ma'at goes on the other.", "If the heart is heavier than the feather, the monster Ammit waits.", "If the heart balances the feather, Osiris welcomes the person."];
  return s + kCap(step === 0 ? "A judgement in the afterlife" : caps[step - 1] ? ["The heart is weighed", "Against the feather of Ma'at", "A heavy heart: Ammit waits", "A balanced heart: welcome"][step - 1] : "");
}

function weighSteps() {
  return [
    { cap: "Anubis leads the person in. Their heart goes on one side of the scales.", svg: weighSVG(1) },
    { cap: "On the other side is the feather of Ma'at. Ma'at means what is right and true.", svg: weighSVG(2) },
    { cap: "If the heart is heavier than the feather, the monster Ammit waits to eat it.", svg: weighSVG(3) },
    { cap: "If the heart balances the feather, Osiris welcomes the person into the afterlife.", svg: weighSVG(4) }
  ];
}

function bookDeadSVG() {
  const ink = "#1d2b3a";
  let s = kScene("A Book of the Dead", "#f8e6b8", "#fdf3d8") + '<rect x="40" y="56" width="320" height="120" rx="6" fill="#efe0b0" stroke="' + ink + '" stroke-width="2.4"/>';
  for (let i = 0; i < 5; i++) s += '<path d="M60 ' + (76 + i * 16) + 'H200" stroke="' + ink + '" stroke-width="2" stroke-dasharray="' + (6 + (i % 3) * 4) + ' 3" opacity=".6" data-seq="' + i + '/5" data-rise="4" data-ms="500"/>';
  s += '<g transform="translate(290,120)"><path d="M-30 -10H30" stroke="' + ink + '" stroke-width="3"/><path d="M-20 -10L-24 10H-8ZM20 -10L16 10H32Z" fill="#c9a46b" stroke="' + ink + '" stroke-width="1.6"/><circle cx="-16" cy="-32" r="8" fill="#b3342a"/><path d="M16 -26Q22 -40 22 -44Q22 -34 16 -26Z" fill="#f6f0dc" stroke="' + ink + '" stroke-width="1.4"/></g>';
  return s + kCap("Spells on papyrus helped the dead");
}

// ---- Mummy pictures ----
function mumBase(cap) { return kScene(cap, "#f4e5bb", "#fbf3da") + '<rect x="0" y="176" width="400" height="34" fill="#d8bf84"/>'; }

function mumTable() { return '<rect x="86" y="132" width="228" height="12" rx="3" fill="#8a5a33" stroke="#1d2b3a" stroke-width="2"/><path d="M104 144V176M296 144V176" stroke="#8a5a33" stroke-width="7"/>'; }

function mumBody(wrap, tone) {
  const ink = "#1d2b3a";
  let s = '<g><path d="M110 128Q108 108 126 108H290Q312 108 312 128Z" fill="' + (tone || "#e8d6a0") + '" stroke="' + ink + '" stroke-width="2"/><circle cx="128" cy="100" r="12" fill="' + (wrap ? "#f2ead6" : "#b8764a") + '" stroke="' + ink + '" stroke-width="2"/></g>';
  if (wrap) for (let i = 0; i < 8; i++) s += '<path d="M' + (146 + i * 20) + " 108V128" + '" stroke="' + ink + '" stroke-width="1.6" data-seq="' + i + '/8" data-rise="3" data-ms="400"/>';
  return s;
}

function mumStepSVG(k) {
  const ink = "#1d2b3a";
  const caps = ["Washed and made pure", "Organs go into jars", "Covered in natron salt", "Wrapped in linen", "Mask and coffin", "A funeral and burial"];
  let s = mumBase(caps[k - 1]) + mumTable();
  if (k === 1) s += mumBody(false) + '<path d="M60 160c-10-4-10-24 0-28h12c10 4 10 24 0 28z" fill="#8fb4c8" stroke="' + ink + '" stroke-width="1.6"/>' + kFigure(350, 196, 0.85, { dir: -1, robe: "#f2ead6", trim: "#2f7a9a", pose: "hold" });
  if (k === 2) {
    s += mumBody(false);
    ["#c9a46b", "#b5703a", "#c9a46b", "#b5703a"].forEach(function (c, i) {
      s += '<g data-seq="' + i + '/4" data-rise="12" data-ms="600"><path d="M' + (126 + i * 44) + " 100c-9-3-9-24 0-26h16c9 2 9 23 0 26z" + '" transform="translate(0,-4)" fill="' + c + '" stroke="' + ink + '" stroke-width="1.8"/><rect x="' + (126 + i * 44) + '" y="68" width="16" height="6" rx="2" fill="#6b4a2f"/></g>';
    });
    s += '<text class="svgt" x="200" y="56" text-anchor="middle" style="font-size:13px">Four canopic jars</text>';
  }
  if (k === 3) {
    s += mumBody(false);
    s += '<g data-grow="0.1" data-bx="200" data-by="130" data-ms="2400"><path d="M104 130Q130 70 200 74Q270 70 296 130Z" fill="#fbfbf4" stroke="' + ink + '" stroke-width="2"/></g>' +
      '<text class="svgt" x="200" y="62" text-anchor="middle" style="font-size:14px">Natron dries the body: about 40 days</text>';
  }
  if (k === 4) s += mumBody(true) + kFigure(350, 196, 0.85, { dir: -1, robe: "#f2ead6", trim: "#2f7a9a", pose: "hold" });
  if (k === 5) {
    s += '<g data-rise="10" data-ms="700"><path d="M100 144Q96 100 112 96H300Q316 100 312 144Z" fill="#c9a24a" stroke="' + ink + '" stroke-width="2.4"/><circle cx="130" cy="108" r="16" fill="#e8c26a" stroke="' + ink + '" stroke-width="2"/><path d="M118 100H142M122 110H138" stroke="#2f5fd0" stroke-width="3"/><path d="M150 112H300M150 126H300" stroke="#2f5fd0" stroke-width="3" opacity=".7"/></g>';
  }
  if (k === 6) {
    s += '<path d="M30 168H380" stroke="#b79a5a" stroke-width="3"/>' + '<rect x="180" y="96" width="60" height="72" rx="4" fill="#d9b886" stroke="' + ink + '" stroke-width="2"/><path d="M196 168V132H224V168Z" fill="#3b2418"/>' +
      kFigure(110, 196, 0.8, { walk: 60, walkMs: 4800, pose: "hold" }) + kFigure(70, 196, 0.8, { walk: 60, walkMs: 4800, robe: "#2b3a52", item: "basket" });
  }
  return s + kCap(caps[k - 1]);
}

function mumSteps() {
  const c = [
    "First the body was washed and made pure by trained embalmers.",
    "Some organs were taken out. They were treated and put in special jars called canopic jars. The heart stayed in the body.",
    "Then natron, a natural salt, covered the body to dry it. This took about 40 days.",
    "The body was packed with linen and wrapped in many layers of linen bandages. Charms called amulets were wrapped in too.",
    "A mask was placed over the head. Then the mummy was put in a coffin, and the coffin in a bigger stone case called a sarcophagus.",
    "The whole process took about 70 days. Then came the funeral and burial in the tomb."
  ];
  return c.map(function (t, i) { return { cap: t, svg: mumStepSVG(i + 1) }; });
}

function mumDaysSVG() {
  const ink = "#1d2b3a";
  let s = kScene("About 70 days", "#f4e5bb", "#fbf3da");
  s += '<rect x="30" y="90" width="206" height="40" fill="#fbfbf4" stroke="' + ink + '" stroke-width="2" data-grow="0.02" data-bx="30" data-by="110" data-ms="1800"/>' +
    '<rect x="236" y="90" width="134" height="40" fill="#e8d6a0" stroke="' + ink + '" stroke-width="2" data-grow="0.02" data-bx="236" data-by="110" data-ms="1200" data-delay="1800"/>' +
    '<text class="svgt" x="133" y="116" text-anchor="middle" style="font-size:14px">Natron: about 40 days</text><text class="svgt" x="303" y="116" text-anchor="middle" style="font-size:13px">Wrapping, about 30</text>' +
    '<path d="M30 150H370M30 144V156M370 144V156" stroke="' + ink + '" stroke-width="2"/><text class="svgt" x="200" y="176" text-anchor="middle" style="font-size:15px">About 70 days in all</text>';
  return s + kCap("The process took about 70 days");
}

(function () {
  const EG = TOPICS.filter(function (t) { return t.id === "his-egypt"; })[0];
  EG.sources.push(
    { id: "WHE-RA", text: "World History Encyclopedia, Ra (Egyptian God): Ra is the sun god, thought to be the sun itself, riding in his barge across the heavens through the day and descending into the underworld at sunset; in the underworld the serpent Apophis tries to stop his journey and prevent the sunrise (checked 22 Dec 2026).", url: "https://www.worldhistory.org/Ra_(Egyptian_God)/" },
    { id: "EBSCO-RA", text: "EBSCO Research Starters, Ra: Egyptians believed Ra sailed across the sky from dawn to dusk in a solar boat, then travelled through the underworld at night in another boat (checked 22 Dec 2026).", url: "https://ebsco.com/research-starters/religion-and-philosophy/ra-deity" },
    { id: "BM-ANI", text: "British Museum, Book of the Dead of Ani (weighing of the heart): Ani's heart sits on one pan of the scales and is weighed against a feather that stands for Maat, order and what is right; Anubis, god of embalming, attends the scales (checked 22 Dec 2026).", url: "https://www.britishmuseum.org/collection/image/684654001" },
    { id: "GAC-ANI", text: "Google Arts & Culture (British Museum), Papyrus from the Book of the Dead of Ani: Anubis, god of embalming, attends the scales used for weighing the heart; twelve deities supervise the judgement (checked 22 Dec 2026).", url: "https://artsandculture.google.com/asset/papyrus-from-the-book-of-the-dead-of-ani/UgHfZBaRoZAhvg" },
    { id: "PMC-HEART", text: "PubMed Central, The Book of the Dead and the weighing of the heart: Anubis and the deities examined the heart; if it weighed more than the feather of Maat it was consumed by the monster Ammit (checked 22 Dec 2026).", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3960665" },
    { id: "WHE-JUDGE", text: "World History Encyclopedia, The Judgement of the Dead by Osiris (British Museum): in the scene from Hunefer's Book of the Dead, Anubis supervises the scales and Osiris is the judge of the dead (checked 22 Dec 2026).", url: "https://worldhistory.org/image/504" },
    { id: "SMART-BELIEF", text: "Smarthistory, Egyptian mythology and religious beliefs: beliefs changed over time, there was no single official holy book, and the surviving evidence is fragmentary, so historians piece it together from visual and written sources (checked 22 Dec 2026).", url: "https://smarthistory.org/?p=65341" },
    { id: "AUS-MUMMY", text: "Australian Museum, How were ancient Egyptians mummified?: lungs, stomach, liver and intestines were embalmed and placed in canopic jars; the heart was usually left in the body; after 40 days the natron was removed and the body was packed and wrapped in linen, often with amulets and a mask; the whole process lasted about 70 days (checked 22 Dec 2026).", url: "https://australian.museum/how-were-ancient-egyptians-mummified" },
    { id: "SI-MUMMY", text: "Smithsonian, Egyptian Mummies: mummification removed all moisture from the body so it would not easily decay; the process in the New Kingdom took seventy days (checked 22 Dec 2026).", url: "https://www.si.edu/spotlight/ancient-egypt/mummies" },
    { id: "SMART-MUMMY", text: "Smarthistory, The mummification process: the earliest burials were simple pits in the desert sand; there was a lot of experimentation over time; no step-by-step guide to mummification has yet been discovered; the high-quality process took around 70 days (checked 22 Dec 2026).", url: "https://smarthistory.org/the-mummification-process" },
    { id: "NG-MUMMY", text: "National Geographic, How to Make a Mummy in 70 Days or Less: mummies were made out of respect for the gods and the dead, as a natural continuation of the journey after death; the Greek historian Herodotus described mummification in the fifth century BC (checked 22 Dec 2026).", url: "https://www.nationalgeographic.com/history/world-history-magazine/article/egyptian-mummification-technique-process-purpose" }
  );

  EG.levels.push({
    n: 8,
    think: "interpret",
    skill: "beliefs-and-afterlife",
    lesson: [
      {
        say: "Egyptians looked at the sun and saw a god. They called him Ra. By day Ra sailed across the sky in a boat. At sunset he went down into the underworld. At night he sailed through it, and in the morning he came back. Sunrise was Ra being reborn.",
        draw: function (el) { return drawSteps(el, { steps: [
          { cap: "By day Ra sails across the sky in a boat.", svg: raBoatSVG(false) },
          { cap: "At night Ra sails through the underworld. The serpent Apophis tries to stop him.", svg: raBoatSVG(true) }
        ] }); },
        fact: "Egyptians believed Ra sailed across the sky by day and through the underworld by night. His return at dawn was a kind of rebirth.",
        words: [["Ra", "the Egyptian sun god"], ["underworld", "the world of the dead, below the earth"]]
      },
      {
        say: "Egyptians had many gods. Three matter a lot for this story. Ra was the sun god. Anubis was the god of embalming, the work of preserving a body. Osiris was the judge of the dead.",
        svg: godCardsSVG(),
        predict: {
          q: "Which god was the judge of the dead?",
          options: ["Osiris", "Ra", "Anubis"],
          correct: 0,
          why: "Osiris was the judge of the dead. Ra was the sun god and Anubis was the god of embalming."
        },
        fact: "Ra was the sun god, Anubis was the god of embalming, and Osiris was the judge of the dead.",
        words: [["god", "a being people worship"], ["embalm", "to treat a dead body so it does not rot"]],
        spots: [SF(0.18, 0.5, "Ra", "The sun god. He sailed across the sky in a boat."), SF(0.5, 0.5, "Anubis", "The god of embalming, shown with a jackal head."), SF(0.82, 0.5, "Osiris", "The judge of the dead.")]
      },
      {
        say: "Egyptians believed life went on after death, so they prepared. They kept the body safe. They put useful things in the tomb. They also wrote spells on papyrus to guide the dead person. We call these the Book of the Dead.",
        svg: bookDeadSVG(),
        fact: "The Book of the Dead is a set of spells on papyrus. They were meant to help a dead person travel through the afterlife.",
        words: [["afterlife", "life after death"], ["spell", "words that were thought to have magic power"]],
        spots: [SF(0.35, 0.48, "The writing", "Spells were written on papyrus to guide and protect the dead person."), SF(0.72, 0.58, "The scales", "Many Books of the Dead show the scales of judgement.")]
      },
      {
        say: "Now the most famous scene. After death, a person's heart was weighed. Watch the four steps. Press Next step, or press Play all.",
        draw: function (el) { return drawSteps(el, { steps: weighSteps() }); },
        fact: "In the weighing of the heart, the heart was balanced against the feather of Ma'at. A heavy heart was eaten by Ammit.",
        words: [["Ma'at", "the idea of what is right, true and fair"], ["Ammit", "a monster that eats the hearts of people who failed the test"]]
      },
      {
        say: "How do we know all this? From papyri such as the Books of the Dead of Ani and Hunefer, now in the British Museum. But we should be careful. Beliefs changed over time, there was no single holy book, and the evidence that survives is patchy.",
        svg: bookDeadSVG(),
        predict: {
          q: "Was there one official holy book for all Egyptians?",
          options: ["No. Beliefs changed and there was no single holy book", "Yes. Everyone used the same book", "Yes. It was carved on the pyramids"],
          correct: 0,
          why: "Egyptian beliefs changed over time. There was no single official holy book. Historians piece together many sources."
        },
        fact: "There was no official holy book. Beliefs changed over time, and the evidence that survives is fragmentary.",
        words: [["evidence", "things we can look at to find out what was true"]]
      },
      {
        say: "So remember the journey. Ra rises and sets. A person dies. Anubis leads them to the scales. Osiris judges. A light heart wins the afterlife.",
        svg: chainSVG(["Ra sails across the sky", "Anubis leads to the scales", "The heart meets the feather", "Osiris welcomes a balanced heart"])
      }
    ],
    do: {
      engine: "explain",
      cfg: {
        title: "Who is who?",
        hint: "Think about the sun, embalming and the scales.",
        cases: [
          {
            story: "Match the god or object to the job.",
            slots: [
              { lead: "The sun god was...", a: "Ra", w: [{ t: "Osiris", tag: "god-swap" }, { t: "Anubis", tag: "god-swap" }], hint: "He sailed across the sky." },
              { lead: "The god of embalming was...", a: "Anubis", w: [{ t: "Ra", tag: "god-swap" }, { t: "Osiris", tag: "god-swap" }], hint: "Shown with a jackal head." },
              { lead: "The judge of the dead was...", a: "Osiris", w: [{ t: "Ra", tag: "god-swap" }, { t: "Anubis", tag: "god-swap" }], hint: "He welcomed a balanced heart." },
              { lead: "A heart was weighed against...", a: "a feather", w: [{ t: "a gold coin", tag: "treasure-guess" }, { t: "a stone block", tag: "material-guess" }], hint: "The feather of Ma'at." }
            ]
          },
          {
            story: "Check what the Egyptian sources tell us about the afterlife.",
            slots: [
              { lead: "A heavy heart was eaten by...", a: "Ammit", w: [{ t: "Ra", tag: "god-swap" }, { t: "Anubis", tag: "god-swap" }], hint: "A monster that waited by the scales." },
              { lead: "Spells for the dead were written on...", a: "papyrus", w: [{ t: "paper from a shop", tag: "modern-source" }, { t: "metal sheets", tag: "material-guess" }], hint: "Paper made from a reed." },
              { lead: "Egyptian beliefs...", a: "changed over time", w: [{ t: "never changed", tag: "false-certainty" }, { t: "were written in one holy book", tag: "false-certainty" }], hint: "Historians piece the evidence together." },
              { lead: "The Books of Ani and Hunefer are now in the...", a: "British Museum", w: [{ t: "Tower of London", tag: "place-swap" }, { t: "Buckingham Palace", tag: "place-swap" }], hint: "A museum in London." }
            ]
          }
        ]
      }
    },
    quiz: [
      { q: "Which god was the Egyptian sun god?", a: "Ra", w: [{ t: "Osiris", tag: "god-swap" }, { t: "Anubis", tag: "god-swap" }], why: "Ra was the sun god. He sailed across the sky by day and through the underworld by night.", src: "WHE-RA" },
      { q: "In the weighing of the heart, what was the heart weighed against?", a: "The feather of Ma'at", w: [{ t: "A golden crown", tag: "treasure-guess" }, { t: "A stone block", tag: "material-guess" }], why: "The heart was balanced against a feather that stands for Ma'at, what is right and true.", src: "BM-ANI" },
      { q: "What happened to a heart that was heavier than the feather?", a: "The monster Ammit ate it", w: [{ t: "The person became a pharaoh", tag: "reverse" }, { t: "Nothing happened", tag: "no-effect" }], why: "If the heart was heavier than the feather, it was eaten by the monster Ammit.", src: "PMC-HEART" },
      { q: "Who was the judge of the dead?", a: "Osiris", w: [{ t: "Ra", tag: "god-swap" }, { t: "Anubis", tag: "god-swap" }], why: "Osiris was the judge of the dead. Anubis supervised the scales.", src: "WHE-JUDGE" },
      { q: "Which river was the heart of Egyptian life?", a: "The Nile", w: [{ t: "The Thames", tag: "wrong-river" }, { t: "The Euphrates", tag: "wrong-river" }], why: "The Nile gave Egypt water, food and a route for boats.", src: "WHE-NILE", spiral: true }
    ]
  });

  EG.levels.push({
    n: 9,
    think: "careful-reasoning",
    skill: "preservation-process",
    lesson: [
      {
        say: "A mummy is a person from long ago whose body was preserved. Egyptians believed the person would need their body in the afterlife. Mummies were made with care and respect. Today museums treat them the same way.",
        svg: mumStepSVG(5),
        fact: "Mummification removed moisture so a body would not easily decay. It was done out of respect for the gods and the dead.",
        words: [["mummy", "a body that was preserved so it lasted a very long time"], ["embalmer", "a person trained to preserve a body"]]
      },
      {
        say: "Follow the steps. Press Next step to move through them, or press Play all.",
        draw: function (el) { return drawSteps(el, { steps: mumSteps() }); },
        fact: "The best-known method took about 70 days: wash, remove some organs, dry with natron, wrap in linen, then coffin and burial.",
        words: [["natron", "a natural salt that dries things out"], ["canopic jar", "a jar that held organs taken from the body"], ["amulet", "a small charm believed to protect a person"], ["sarcophagus", "a stone case that held a coffin"]]
      },
      {
        say: "How long did it take? The natron stage was about 40 days. The whole process lasted about 70 days.",
        svg: mumDaysSVG(),
        predict: {
          q: "About how long did the whole mummification process take?",
          options: ["About 70 days", "About 7 days", "About 7 years"],
          correct: 0,
          why: "The high-quality process lasted about 70 days. The natron stage was about 40 days of that."
        },
        fact: "Natron dried the body for about 40 days. The whole process lasted about 70 days.",
        words: []
      },
      {
        say: "Why jars? The lungs, stomach, liver and intestines were treated and put in four canopic jars. The heart was usually left in the body, because Egyptians thought it was the centre of thought and feeling. Later, organs were often wrapped and put back in the body instead.",
        svg: mumStepSVG(2),
        fact: "Lungs, stomach, liver and intestines went into canopic jars. The heart was usually left in the body. After about 1000 BC the practice changed.",
        words: [["organ", "a part of the body with a job, like the liver"]],
        spots: [SF(0.5, 0.42, "Canopic jars", "Four jars held the lungs, stomach, liver and intestines."), SF(0.45, 0.68, "The body", "The heart was usually left inside the body.")]
      },
      {
        say: "How do we know? Nobody has found a step-by-step guide to mummification. We learn from studying mummies, from tomb remains, and from later writers such as the Greek historian Herodotus. So some details are still debated.",
        svg: mumStepSVG(6),
        predict: {
          q: "Has a full step-by-step guide to mummification been found?",
          options: ["No. We piece it together from remains and later writers", "Yes. It is on one papyrus", "Yes. It is on the Rosetta Stone"],
          correct: 0,
          why: "No step-by-step guide has been found. Historians use mummies, tomb remains and later writers."
        },
        fact: "No step-by-step guide to mummification has been found. Historians use mummies, tomb finds and writers such as Herodotus.",
        words: [["Herodotus", "a Greek writer from about 2,500 years ago who described mummification"]]
      },
      {
        say: "Remember the order. Wash. Remove some organs. Dry with natron. Wrap in linen. Coffin and burial.",
        svg: chainSVG(["Wash the body", "Dry it with natron", "Wrap it in linen", "Place it in a coffin and tomb"])
      }
    ],
    do: {
      engine: "sort",
      cfg: {
        title: "Mummy steps",
        prompt: "Tap a step. Then tap the stage where it belongs.",
        afterPick: "Now tap the stage where it belongs.",
        afterPick0: "Tap a step first.",
        hint: "Think first, then drying, then wrapping.",
        bins: [{ id: "prep", label: "Getting ready" }, { id: "dry", label: "Drying" }, { id: "wrap", label: "Wrapping and burial" }],
        items: [
          { id: "wash", label: "Wash the body", icon: "bath", bin: "prep" },
          { id: "jars", label: "Fill canopic jars", icon: "water", bin: "prep" },
          { id: "natron", label: "Cover with natron", icon: "rock", bin: "dry" },
          { id: "wait", label: "Wait about 40 days", icon: "water", bin: "dry" },
          { id: "bandage", label: "Wrap in linen", icon: "paper", bin: "wrap" },
          { id: "coffin", label: "Place in a sarcophagus", icon: "block", bin: "wrap" }
        ]
      }
    },
    quiz: [
      { q: "What was natron used for?", a: "To dry the body", w: [{ t: "To paint the coffin", tag: "purpose-swap" }, { t: "To feed the gods", tag: "purpose-swap" }], why: "Natron is a natural salt that dried the body.", src: "AUS-MUMMY" },
      { q: "Which organ was usually left in the body?", a: "The heart", w: [{ t: "The liver", tag: "organ-swap" }, { t: "The lungs", tag: "organ-swap" }], why: "The heart was usually left in the body. Lungs, stomach, liver and intestines went in canopic jars.", src: "AUS-MUMMY" },
      { q: "About how long did the whole process take?", a: "About 70 days", w: [{ t: "About 7 days", tag: "number-swap" }, { t: "About 7 years", tag: "number-swap" }], why: "The high-quality process took about 70 days.", src: "SI-MUMMY" },
      { q: "Has a step-by-step guide to mummification been found?", a: "No. Historians piece it together from evidence", w: [{ t: "Yes. It is on a pyramid wall", tag: "false-certainty" }, { t: "Yes. It was written by Ra", tag: "myth-fact" }], why: "No step-by-step guide has been discovered. We study mummies, tombs and later writers.", src: "SMART-MUMMY" },
      { q: "Who weighed the heart against the feather in pictures of the judgement?", a: "Anubis attended the scales", w: [{ t: "A pharaoh", tag: "who-swap" }, { t: "A farmer", tag: "who-swap" }], why: "Anubis attended the scales in the judgement scene.", src: "GAC-ANI", spiral: true }
    ]
  });
})();
