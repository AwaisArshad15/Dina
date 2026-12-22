// Ancient Sumer, levels 10 to 12: scribe school and cuneiform, the Epic of Gilgamesh, inventions and number. Code-drawn sketches. Every claim has a source in the topic's list.

function smBase2(cap, top, bot) { return kScene(cap, top || "#f6e3b4", bot || "#fbf0d2"); }

function smSchoolSVG() {
  let s = smBase2("The House of Tablets") + '<rect x="0" y="160" width="400" height="50" fill="#d9bd84"/>';
  s += '<rect x="40" y="70" width="320" height="90" fill="#c9a06a" stroke="' + INK + '" stroke-width="2.2"/><rect x="40" y="62" width="320" height="10" fill="#a67840" stroke="' + INK + '" stroke-width="2"/>';
  [[90, 0], [150, 1], [210, 2]].forEach(function (p) { s += '<g data-seq="' + p[1] + '/4" data-rise="8" data-ms="600">' + kFigure(p[0], 190, 0.75, { robe: "#f2ead6", trim: ["#2f5fd0", "#4f9a3a", "#c8432f"][p[1]] }) + "</g>"; });
  s += '<g data-seq="3/4" data-rise="8" data-ms="600">' + kFigure(310, 190, 0.95, { robe: "#f6f0dc", trim: "#8a4a9e", dir: -1 }) + "</g>";
  return s + pill(200, 54, "Edubba: the House of Tablets", 12) + pill(310, 116, "Teacher", 12) + kCap("Boys learned to read, write and count");
}

function smTabletSVG(k) {
  let s = smBase2(["Shape the clay", "Press the stylus", "Let it dry"][k - 1], "#f6e3b4", "#fbf0d2") + '<rect x="0" y="150" width="400" height="60" fill="#d9bd84"/>';
  s += '<rect x="130" y="92" width="140" height="70" rx="12" fill="' + (k === 3 ? "#b98f5f" : "#a6774a") + '" stroke="' + INK + '" stroke-width="2.2"/>';
  if (k >= 2) for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) s += '<path data-seq="' + ((r * 5 + c) % 6) + '/6" data-rise="0" data-ms="400" d="M' + (150 + c * 22) + " " + (110 + r * 16) + "l9 4-9 4Z" + '" fill="#6b4a2a" stroke="#4a331c" stroke-width="1"/>';
  if (k === 2) s += '<path d="M270 60L214 108" stroke="#9a8a3a" stroke-width="6" stroke-linecap="round"/><path d="M214 108l-6 8 12-2Z" fill="#9a8a3a" stroke="' + INK + '" stroke-width="1.2"/>';
  if (k === 3) s += kSun(334, 66, 14, "#f08a2a");
  return s + kCap(["Student makes the tablet", "A reed stylus leaves wedge marks", "The sun hardens the clay"][k - 1]);
}

function smTabletSteps() {
  return [
    { cap: "Students made their own tablets from wet clay. They shaped the wet clay by hand.", svg: smTabletSVG(1) },
    { cap: "The writer used a reed stylus. A carefully cut reed pressed into soft clay left a wedge-shaped mark.", svg: smTabletSVG(2) },
    { cap: "Then the tablet was left to dry hard.", svg: smTabletSVG(3) }
  ];
}

function smWedgesSVG() {
  let s = smBase2("Wedge marks", "#f6e3b4", "#fbf0d2") + '<rect x="40" y="40" width="320" height="130" rx="14" fill="#a6774a" stroke="' + INK + '" stroke-width="2.4"/>';
  for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) {
    const x = 62 + c * 36, y = 62 + r * 28, n = (r + c) % 3;
    s += '<g data-seq="' + ((r * 8 + c) % 8) + '/8" data-rise="0" data-ms="350" fill="#5b3c20" stroke="#3c2813" stroke-width="1"><path d="M' + x + " " + y + "l12 4-12 4Z"+ '"/>' + (n > 0 ? '<path d="M' + (x + 14) + " " + (y - 4) + "l4 12-8-4Z" + '"/>' : "") + (n > 1 ? '<path d="M' + (x + 4) + " " + (y + 12) + "l12 2-8 6Z" + '"/>' : "") + "</g>";
  }
  return s + pill(200, 190, "Cuneiform means wedge-shaped", 13) + kCap("Wedges pressed into clay");
}

function smCountSVG() {
  let s = smBase2("Counting goods", "#f6ead0", "#fbf3df") + '<rect x="0" y="150" width="400" height="60" fill="#d9bd84"/>';
  [0, 1, 2].forEach(function (i) {
    const x = 80 + i * 120;
    s += '<g data-seq="' + i + '/3" data-rise="8" data-ms="600"><path d="M' + (x - 24) + " 150Q" + (x - 30) + " 108 " + x + " 98Q" + (x + 30) + " 108 " + (x + 24) + ' 150Z" fill="#d9bd84" stroke="' + INK + '" stroke-width="2"/>' +
      Array(i + 2).join(0).split("").map(function (_, k) { return '<path d="M' + (x - 14 + k * 9) + ' 168v18" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>'; }).join("") + '<text class="svgt" x="' + x + '" y="134" text-anchor="middle" style="font-size:13px">barley</text></g>';
  });
  return s + pill(200, 64, "Marks count the sacks", 13) + kCap("Writing began with counting");
}

function smKingSVG() {
  let s = smBase2("Gilgamesh, king of Uruk", "#f8e4b4", "#fdf1d0") + '<rect x="0" y="160" width="400" height="50" fill="#d9bd84"/>';
  s += '<path d="M20 160V120H110V160" fill="#c9a06a" stroke="' + INK + '" stroke-width="2.2"/><path d="M290 160V120H380V160" fill="#c9a06a" stroke="' + INK + '" stroke-width="2.2"/>';
  s += '<g data-seq="0/2" data-rise="10" data-ms="800">' + kFigure(200, 188, 1.35, { robe: "#f2ead6", trim: "#f0b429", pose: "up" }) + '<path d="M184 96h32l-4-14-8 8-8-8-4 6Z" fill="#f0b429" stroke="' + INK + '" stroke-width="1.6"/></g>';
  return s + pill(200, 54, "A king of Uruk, long ago", 13) + kCap("A king who became a hero of stories");
}

function smStorySVG(k) {
  let s = smBase2(["A proud king", "A wild friend", "The Cedar Forest", "A search for life without end"][k - 1], "#f4e8cc", "#faf2dc") + '<rect x="0" y="160" width="400" height="50" fill="#d9bd84"/>';
  if (k === 1) s += kFigure(200, 188, 1.3, { robe: "#f2ead6", trim: "#f0b429" }) + '<path d="M184 96h32l-4-14-8 8-8-8-4 6Z" fill="#f0b429" stroke="' + INK + '" stroke-width="1.6"/>';
  if (k === 2) s += '<g data-seq="0/2" data-rise="8" data-ms="700">' + kFigure(130, 188, 1.2, { robe: "#f2ead6", trim: "#f0b429" }) + '</g><g data-seq="1/2" data-rise="8" data-ms="700">' + kFigure(270, 188, 1.2, { robe: "#8a6a3a", trim: "#4f9a3a", dir: -1 }) + "</g>";
  if (k === 3) s += [60, 130, 200, 270, 340].map(function (x, i) { return '<g data-seq="' + (i % 4) + '/4" data-rise="6" data-ms="500">' + kTree(x, 170, 1.1) + "</g>"; }).join("") + kFigure(160, 192, 0.8, { robe: "#f2ead6", trim: "#f0b429", item: "spear" });
  if (k === 4) s += kFigure(120, 188, 1.15, { robe: "#f2ead6", trim: "#f0b429", pose: "up" }) + '<g data-seq="0/1" data-rise="8" data-ms="800"><path d="M260 180q10-40 6-70" fill="none" stroke="#4f9a3a" stroke-width="5" stroke-linecap="round"/><path d="M266 110q-14-6-20 6M266 124q14-6 20 6" fill="none" stroke="#4f9a3a" stroke-width="4" stroke-linecap="round"/></g>';
  return s + pill(200, 56, ["Gilgamesh rules Uruk", "Enkidu, made by the gods", "Gilgamesh and Enkidu go on a quest", "A plant that makes you young"][k - 1], 12) + kCap(["Gilgamesh rules Uruk", "The gods make Enkidu", "The two friends travel", "Gilgamesh searches"][k - 1]);
}

function smStorySteps() {
  return [
    { cap: "In the story Gilgamesh is the proud king of Uruk. He is strong, but he rules harshly.", svg: smStorySVG(1) },
    { cap: "The gods make a wild man called Enkidu to stand up to him. They fight, then become friends.", svg: smStorySVG(2) },
    { cap: "Together they travel to the Cedar Forest and defeat a monster named Humbaba. Later a Bull of Heaven is sent against Uruk.", svg: smStorySVG(3) },
    { cap: "Enkidu dies. Gilgamesh is afraid of death and searches for a life that never ends. In the end he learns that no human can live forever. He goes home to Uruk.", svg: smStorySVG(4) }
  ];
}

function smFloodSVG() {
  let s = smBase2("The flood story", "#cfd8e4", "#e4eaf2") + '<rect x="0" y="120" width="400" height="90" fill="#5fb3e6" opacity=".7"/>';
  s += '<path d="M0 126q25-10 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0" fill="none" stroke="#2f7fc0" stroke-width="3"/>';
  s += '<g data-seq="0/2" data-rise="8" data-ms="800">' + kBoat(200, 128, 2.6) + "</g>";
  return s + pill(200, 60, "Utnapishtim survives the flood", 13) + kCap("The hero of the flood tells Gilgamesh his story");
}

function smTabletFoundSVG() {
  let s = smBase2("Tablets from Nineveh", "#efe6d2", "#f7f0e0") + '<rect x="0" y="164" width="400" height="46" fill="#d4b890"/>';
  [[90, 130], [170, 120], [250, 138], [326, 124]].forEach(function (p, i) { s += '<g data-seq="' + i + '/4" data-rise="8" data-ms="600"><rect x="' + (p[0] - 30) + '" y="' + p[1] + '" width="60" height="38" rx="6" fill="#a6774a" stroke="' + INK + '" stroke-width="2"/><path d="M' + (p[0] - 20) + " " + (p[1] + 12) + "h40M" + (p[0] - 20) + " " + (p[1] + 22) + 'h30" stroke="#5b3c20" stroke-width="3" stroke-dasharray="4 3"/></g>'; });
  return s + pill(200, 80, "King Ashurbanipal's library", 13) + kCap("Found in 1849 by Austen Henry Layard");
}

function smWheelSVG(mode) {
  let s = smBase2(mode === 1 ? "A potter's wheel" : "Carts with wheels", "#f6e3b4", "#fbf0d2") + '<rect x="0" y="160" width="400" height="50" fill="#d9bd84"/>';
  if (mode === 1) {
    s += '<ellipse cx="200" cy="140" rx="70" ry="16" fill="#8a5a2b" stroke="' + INK + '" stroke-width="2.2"/><path d="M200 142V176" stroke="' + INK + '" stroke-width="6"/><ellipse cx="200" cy="134" rx="22" ry="7" fill="#c46a46" stroke="' + INK + '" stroke-width="1.6"/><path d="M180 134q4-34 20-34t20 34Z" fill="#c46a46" stroke="' + INK + '" stroke-width="2"/>' + '<g data-seq="0/1" data-rise="0" data-ms="900"><path d="M130 130a70 16 0 0 1 20 -10" fill="none" stroke="#f0b429" stroke-width="3" stroke-dasharray="4 5"/></g>';
    s += kFigure(310, 190, 0.95, { robe: "#f2ead6", trim: "#2f5fd0", dir: -1 });
  } else {
    s += '<g data-seq="0/1" data-rise="10" data-ms="900"><rect x="130" y="112" width="140" height="32" rx="4" fill="#a67840" stroke="' + INK + '" stroke-width="2.2"/>' + [158, 242].map(function (x) { return '<circle cx="' + x + '" cy="152" r="18" fill="#c9a06a" stroke="' + INK + '" stroke-width="2.4"/><circle cx="' + x + '" cy="152" r="4" fill="' + INK + '"/>'; }).join("") + '<path d="M270 126H320" stroke="' + INK + '" stroke-width="3"/></g>';
  }
  return s + pill(200, 56, mode === 1 ? "Used about 3500 BCE" : "Carts by about 3000 BCE", 13) + kCap(mode === 1 ? "A spinning wheel for shaping clay" : "Wheels for carrying loads");
}

function smBrickSVG() {
  let s = smBase2("Bricks from moulds", "#f6e3b4", "#fbf0d2") + '<rect x="0" y="160" width="400" height="50" fill="#d9bd84"/>';
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].forEach(function (i) { s += '<rect data-seq="' + (i % 5) + '/5" data-rise="6" data-ms="450" x="' + (50 + (i % 5) * 60) + '" y="' + (112 + Math.floor(i / 5) * 24) + '" width="52" height="20" rx="2" fill="#c9a06a" stroke="' + INK + '" stroke-width="1.8"/>'; });
  s += '<g data-seq="0/2" data-rise="8" data-ms="500"><rect x="300" y="64" width="64" height="30" rx="3" fill="#8a5a2b" stroke="' + INK + '" stroke-width="2"/><rect x="310" y="72" width="44" height="14" fill="#d9bd84"/></g>';
  return s + pill(332, 106, "Mould", 12) + pill(150, 196, "One worker could make ten or more", 12) + kCap("Bricks by the dozen");
}

function smBase60SVG() {
  let s = smBase2("60 in everyday time", "#f4efe0", "#faf6ea") + '<circle cx="200" cy="120" r="70" fill="#fbfbf4" stroke="' + INK + '" stroke-width="3"/>';
  for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; s += '<path data-seq="' + (k % 6) + '/6" data-rise="0" data-ms="400" d="M' + (200 + Math.sin(a) * 58) + " " + (120 - Math.cos(a) * 58) + "L" + (200 + Math.sin(a) * 66) + " " + (120 - Math.cos(a) * 66) + '" stroke="' + INK + '" stroke-width="3"/>'; }
  s += '<path d="M200 120V70M200 120L236 138" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>';
  return s + pill(60, 98, "60 minutes", 13) + pill(340, 98, "60 seconds", 13) + kCap("An hour has 60 minutes, a minute has 60 seconds");
}

function smDivisorsSVG() {
  let s = smBase2("Slicing 60 evenly", "#f4efe0", "#faf6ea");
  [[2, 30], [3, 20], [4, 15], [5, 12], [6, 10]].forEach(function (p, i) {
    const y = 44 + i * 30, w = 300 / p[0];
    s += '<g data-seq="' + i + '/5" data-rise="6" data-ms="500">' + Array(p[0] + 1).join(0).split("").map(function (_, k) { return '<rect x="' + (50 + k * w) + '" y="' + y + '" width="' + (w - 2) + '" height="22" rx="3" fill="' + ["#17856b", "#2f5fd0", "#c8761f", "#8a4a9e", "#c8432f"][i] + '" stroke="' + INK + '" stroke-width="1.4"/>'; }).join("") +
      '<text class="svgt" x="46" y="' + (y + 16) + '" text-anchor="end" style="font-size:13px">' + p[0] + " x " + p[1] + "</text></g>";
  });
  return s + kCap("60 can be shared evenly in many ways");
}

function smFirstsSVG() {
  let s = smBase2("Sumer: many firsts", "#f6efe0", "#fbf6e8");
  [["Writing on clay", "c. 3500 BCE"], ["Potter's wheel", "c. 3500 BCE"], ["Mould-made bricks", "c. 3100 BCE"], ["Carts", "by c. 3000 BCE"], ["60 minutes, 60 seconds", "c. 3000 BCE"]].forEach(function (r, i) {
    const y = 36 + i * 33;
    s += '<g data-seq="' + i + '/5" data-rise="6" data-ms="500"><rect x="40" y="' + y + '" width="320" height="28" rx="8" fill="#fbfbf4" stroke="' + INK + '" stroke-width="1.8"/><text class="svgt" x="54" y="' + (y + 19) + '" style="font-size:13px">' + r[0] + '</text><text class="svgt" x="346" y="' + (y + 19) + '" text-anchor="end" style="font-size:12px">' + r[1] + "</text></g>";
  });
  return s + kCap("Dates are rounded and approximate");
}

(function () {
  const SU = TOPICS.filter(function (t) { return t.id === "his-sumer"; })[0];
  SU.sources.push(
    { id: "WHE-EDU", text: "World History Encyclopedia, Education in Mesopotamia: the school was the edubba, the House of Tablets; students made their own tablets and began with a reed stylus; they entered school before age ten and graduated about twelve years later (checked 22 Dec 2026).", url: "https://www.worldhistory.org/article/2203/" },
    { id: "WHE-CUNEI", text: "World History Encyclopedia, Cuneiform: the name comes from the Latin cuneus, meaning wedge; a carefully cut writing tool was pressed into soft clay to make wedge-like marks; the number of characters was reduced from over 1,000 to 600; students learned wedge marks, then characters, then sentences (checked 22 Dec 2026).", url: "https://www.worldhistory.org/cuneiform/" },
    { id: "WHE-GILG", text: "World History Encyclopedia, Gilgamesh: a semi-mythic king of Uruk widely accepted as the fifth king, reigning in the 26th century BCE; in the epic, the wild man Enkidu is made by the gods to humble him and becomes his friend; they kill Humbaba in the Cedar Forest, defeat the Bull of Heaven, Enkidu dies and Gilgamesh seeks eternal life from Utnapishtim, survivor of the flood; he fails to stay awake for six days and nights, loses a youth-restoring plant to a snake and returns to Uruk; the standard version was written some 700 to 1,000 years after his reign; tablets were found at Nineveh by Layard in 1849 in the library of Ashurbanipal (checked 22 Dec 2026).", url: "https://www.worldhistory.org/Gilgamesh/" },
    { id: "WHE-INV", text: "World History Encyclopedia, Mesopotamian Inventions: potter's wheel about 3500 BCE; two- and four-wheeled carts by about 3000 BCE; the oldest wheel found so far comes from central Europe; mass-produced bricks from moulds about 3100 BCE, letting one worker make ten or more; mathematics was used for dividing land and planning canals; the day of 12 hours of light and 12 of dark and the 60-minute hour and 60-second minute are usually dated to about 3000 BCE; some firsts credited to Sumer were developed later (checked 22 Dec 2026).", url: "https://www.worldhistory.org/article/1859/" }
  );

  SU.levels.push({
    n: 10,
    think: "decode",
    skill: "scribes-and-cuneiform",
    lesson: [
      {
        say: "Where did scribes learn? In a school called the edubba, which means House of Tablets. Boys started before the age of ten. They studied there for about twelve years.",
        svg: smSchoolSVG(),
        predict: {
          q: "What did Sumerians call a school?",
          options: ["The edubba, or House of Tablets", "The ziggurat", "The shaduf"],
          correct: 0,
          why: "A Sumerian school was the edubba, meaning House of Tablets."
        },
        fact: "A school was called the edubba, the House of Tablets. Students started before age ten and stayed about twelve years.",
        words: [["scribe", "a person who could read and write and kept records"], ["edubba", "a Sumerian school, the House of Tablets"]]
      },
      {
        say: "Students made their own tablets. Press Next step, or press Play all.",
        draw: function (el) { return drawSteps(el, { steps: smTabletSteps() }); },
        fact: "Students made their own clay tablets and wrote on them with a reed stylus.",
        words: [["stylus", "a pen cut from a reed, used to press marks into clay"], ["tablet", "a flat piece of clay used for writing"]]
      },
      {
        say: "The writing is called cuneiform. That name comes from a Latin word for wedge. Writers pressed a tool into soft clay and each press made a small wedge. Over time scribes cut the number of signs to about six hundred.",
        svg: smWedgesSVG(),
        predict: {
          q: "What does the word cuneiform describe?",
          options: ["Wedge-shaped marks", "Curly lines in ink", "Pictures made of stone"],
          correct: 0,
          why: "Cuneiform comes from a Latin word for wedge."
        },
        fact: "Cuneiform means wedge-shaped. The number of signs was cut from over 1,000 to about 600.",
        words: [["cuneiform", "writing made of wedge-shaped marks pressed into clay"]]
      },
      {
        say: "How did a student learn? First wedge marks. Then whole characters. Then sentences. It took years of practice.",
        svg: chainSVG(["First learn the wedge marks", "Then learn the characters", "Then write whole sentences"]),
        fact: "Students learned wedge marks first, then characters, then sentences.",
        words: [["character", "a sign that stands for a word or a sound"]]
      },
      {
        say: "Why did people start writing? Not for stories at first. They needed to count things. Early marks showed how many sacks of barley or sheep belonged to whom. Later the signs came to stand for words.",
        svg: smCountSVG(),
        fact: "Writing began with number marks and simple pictures used to record goods.",
        words: [["record", "to write down so it is not forgotten"]]
      },
      {
        say: "Who went to school? Mostly boys from richer families. Girls could go if their fathers wished. Learning to write was hard work that took many years.",
        svg: scribeSVG("A scribe at work"),
        fact: "Upper-class boys went to school. Girls went if their fathers wished.",
        words: [["accounts", "a record of money and goods"]]
      }
    ],
    do: {
      engine: "sort",
      cfg: {
        title: "Scribe school",
        prompt: "Tap an item. Then tap the group where it belongs.",
        afterPick: "Now tap the group where it belongs.",
        afterPick0: "Tap an item first.",
        hint: "Think about the tool, what it writes on and where it happens.",
        bins: [{ id: "tool", label: "Tool" }, { id: "mat", label: "Material" }, { id: "place", label: "Place" }],
        items: [
          { id: "stylus", label: "Reed stylus", icon: "stylus", bin: "tool" },
          { id: "clay", label: "Wet clay", icon: "block", bin: "mat" },
          { id: "tablet", label: "Clay tablet", icon: "tablet", bin: "mat" },
          { id: "edubba", label: "Edubba", icon: "hall", bin: "place" }
        ]
      }
    },
    quiz: [
      Q("What does edubba mean?", "House of Tablets", [["House of Reeds", "word-guess"], ["Tower of Gods", "word-guess"]], "The edubba was the House of Tablets, the Sumerian school.", "WHE-EDU"),
      Q("How long did students stay at school?", "About twelve years", [["Two weeks", "number-swap"], ["One day", "number-swap"]], "Students entered before age ten and graduated about twelve years later.", "WHE-EDU"),
      Q("What shape of mark gives cuneiform its name?", "A wedge", [["A circle", "word-guess"], ["A star", "word-guess"]], "Cuneiform comes from the Latin cuneus, meaning wedge.", "WHE-CUNEI"),
      Q("What did students learn first?", "Wedge marks", [["Whole stories", "order-swap"], ["Long poems", "order-swap"]], "They learned wedge marks, then characters, then sentences.", "WHE-CUNEI"),
      Q("What was a stylus pressed into?", "Soft clay", [["Wet sand on a beach", "material-guess"], ["Sheets of papyrus", "material-guess"]], "The stylus was pressed into soft clay to make wedges.", "WHE-CUNEI"),
      Q("Who usually went to school in Sumer?", "Upper-class boys", [["Every child", "false-certainty"], ["Only soldiers", "false-certainty"]], "Upper-class boys went to school. Girls went if their fathers wished.", "WHE-DAILY", true)
    ]
  });

  SU.levels.push({
    n: 11,
    think: "distinguish",
    skill: "story-and-history",
    lesson: [
      {
        say: "One of the oldest stories in the world is about Gilgamesh. Gilgamesh was probably a real king of Uruk. Historians think he ruled around 2600 BCE, though some give a different date. Over the years people told many tales about him.",
        svg: smKingSVG(),
        predict: {
          q: "Who was Gilgamesh?",
          options: ["A king of Uruk who became a hero of stories", "A Sumerian god of the sea", "A pharaoh of Egypt"],
          correct: 0,
          why: "Gilgamesh was a king of Uruk, and he became the hero of poems and a long story."
        },
        fact: "Gilgamesh was a king of Uruk, probably about 2600 BCE. He became the hero of old stories.",
        words: [["epic", "a long story poem about heroes"], ["myth", "an old story, often about gods and heroes"]]
      },
      {
        say: "Here is the story of the Epic of Gilgamesh. Press Next step, or press Play all.",
        draw: function (el) { return drawSteps(el, { steps: smStorySteps() }); },
        fact: "In the epic, Gilgamesh and Enkidu become friends. After Enkidu dies, Gilgamesh searches for life without end and learns that humans cannot live forever.",
        words: [["immortal", "living forever"]]
      },
      {
        say: "On his search Gilgamesh met Utnapishtim, who had survived a great flood. He set a test. Stay awake for six days and nights. Gilgamesh fell asleep. Gilgamesh went home to Uruk, whose great wall was said to be his work.",
        svg: smFloodSVG(),
        predict: {
          q: "What did Utnapishtim ask Gilgamesh to do?",
          options: ["Stay awake for six days and nights", "Build a ziggurat", "Count the stars"],
          correct: 0,
          why: "The test was to stay awake for six days and nights. Gilgamesh failed."
        },
        fact: "Utnapishtim survived a flood. Gilgamesh failed his test of staying awake for six days and nights.",
        words: [["survivor", "someone who stays alive after a disaster"]]
      },
      {
        say: "How do we know the story? In 1849 the archaeologist Austen Henry Layard found clay tablets at Nineveh in the library of King Ashurbanipal. They held the story. Later scholars learned to read them.",
        svg: smTabletFoundSVG(),
        fact: "Layard found tablets of the epic at Nineveh in 1849, in the library of King Ashurbanipal.",
        words: [["archaeologist", "a scientist who studies the past by digging up what people left"], ["library", "a place where writings are kept"]]
      },
      {
        say: "Is it history or story? Both. A real king may have lived. Poems about him were told for centuries. Poets later joined them into one long epic. The standard version was written seven hundred to a thousand years after his reign.",
        svg: chainSVG(["A real king of Uruk lived about 2600 BCE", "Poems told about his deeds", "Poets joined them into an epic", "Tablets let us read it today"]),
        fact: "The standard epic was written about 700 to 1,000 years after Gilgamesh's reign.",
        words: [["evidence", "facts you can use to show something is true"]]
      },
      {
        say: "A good historian keeps story and evidence apart. A tablet tells us what people believed. It does not prove that the monsters were real.",
        svg: smWedgesSVG(),
        fact: "A story shows what people believed. Evidence shows what happened.",
        words: [["source", "something that gives us information about the past"]]
      }
    ],
    do: {
      engine: "claim",
      cfg: {
        title: "Story or history?",
        questions: [
          CL("Sam says: Gilgamesh killed a real monster called Humbaba.", "Is Sam right?", "No. That is part of the story, not proven history", [["Yes. The tablets prove it", "false-certainty"], ["Yes. Everyone agrees", "false-certainty"]], "Humbaba is in the epic, which is a story. A real king may have lived but the monsters belong to the tale.", "WHE-GILG"),
          CL("Mia says: Gilgamesh may have been a real king of Uruk.", "Is Mia right?", "Yes. Historians think he was probably a real king", [["No. He was invented from nothing", "false-certainty"], ["No. Uruk had no kings", "ruler-mix"]], "Gilgamesh is widely accepted as an early king of Uruk, though the stories grew up around him.", "WHE-GILG"),
          CL("Omar says: The epic was written the same week Gilgamesh died.", "Is Omar right?", "No. It was written many centuries after", [["Yes. Scribes wrote it at once", "false-certainty"], ["Yes. It was written by Gilgamesh himself", "false-certainty"]], "The standard version was written about 700 to 1,000 years after his reign.", "WHE-GILG")
        ]
      }
    },
    quiz: [
      Q("Which city did Gilgamesh rule?", "Uruk", [["Memphis", "place-swap"], ["Troy", "place-swap"]], "Gilgamesh was king of Uruk.", "WHE-GILG"),
      Q("Who was made by the gods to stand up to Gilgamesh?", "Enkidu", [["Utnapishtim", "name-swap"], ["Ur-Nammu", "name-swap"]], "The gods made Enkidu, who became his friend.", "WHE-GILG"),
      Q("In the Cedar Forest Gilgamesh and Enkidu defeated which monster?", "Humbaba", [["Anubis", "name-swap"], ["Medusa", "name-swap"]], "They killed Humbaba in the Cedar Forest.", "WHE-GILG"),
      Q("Where did Layard find tablets of the epic in 1849?", "In King Ashurbanipal's library at Nineveh", [["Inside the Great Pyramid", "place-swap"], ["In a Roman fort", "place-swap"]], "The tablets were found at Nineveh in the library of Ashurbanipal.", "WHE-GILG"),
      Q("How long after Gilgamesh was the standard epic written?", "About 700 to 1,000 years", [["About 7 days", "number-swap"], ["About 70 days", "number-swap"]], "The standard version was written some 700 to 1,000 years after his reign.", "WHE-GILG"),
      Q("What did the Sumerian writing tool stylus leave in clay?", "Wedge marks", [["Ink dots", "tool-guess"], ["Scratches of a pencil", "tool-guess"]], "A stylus pressed into soft clay leaves a wedge.", "WHE-CUNEI", true)
    ]
  });

  SU.levels.push({
    n: 12,
    think: "calculate",
    skill: "inventions-and-sixty",
    lesson: [
      {
        say: "Sumer was full of clever ideas. Potters used a turning wheel by about 3500 BCE. The wheel spun and the clay was shaped while it turned, so many pots could be made quickly.",
        svg: smWheelSVG(1),
        predict: {
          q: "What did the first wheels in Sumer help to make?",
          options: ["Pots of clay", "Paper", "Glass bottles"],
          correct: 0,
          why: "The turning wheel was used by potters to shape clay."
        },
        fact: "The potter's wheel was in use about 3500 BCE.",
        words: [["potter", "a person who makes pots from clay"]]
      },
      {
        say: "Carts came next. By about 3000 BCE there were carts with two or four wheels. A careful point: the oldest wheel found so far is from central Europe. So we cannot say the wheel was invented in Sumer. Sumerians used it in clever ways.",
        svg: smWheelSVG(2),
        predict: {
          q: "Where was the oldest wheel found so far?",
          options: ["Central Europe", "Sumer", "Egypt"],
          correct: 0,
          why: "The oldest wheel found so far comes from central Europe."
        },
        fact: "Carts with wheels were used by about 3000 BCE. The oldest wheel found so far is from central Europe.",
        words: [["cart", "a vehicle with wheels pulled by an animal"]]
      },
      {
        say: "Bricks were made with moulds. A mould shapes wet clay into the same size every time. One worker could make ten or more at a time. Mould-made bricks appear about 3100 BCE.",
        svg: smBrickSVG(),
        fact: "Moulds let one worker make ten or more bricks at a time, about 3100 BCE.",
        words: [["mould", "a shaped container that gives something its form"]]
      },
      {
        say: "Sumerians counted in sixties. The 60-minute hour and the 60-second minute still follow that old habit. It is usually dated to about 3000 BCE. We do not know for sure why they chose sixty.",
        svg: smBase60SVG(),
        predict: {
          q: "How many minutes are in an hour, a habit that goes back to Sumer?",
          options: ["60", "100", "24"],
          correct: 0,
          why: "An hour has 60 minutes, the system usually traced to Sumer."
        },
        fact: "The 60-minute hour and 60-second minute are usually traced to Sumer, about 3000 BCE.",
        words: [["base 60", "counting in groups of sixty"]]
      },
      {
        say: "Why is sixty handy? You can share it equally in many ways. Two groups of 30. Three groups of 20. Four groups of 15. Five groups of 12. Six groups of 10. Try it: how many 5-minute pieces fit in an hour? Twelve.",
        svg: smDivisorsSVG(),
        predict: {
          q: "How many 5-minute pieces make an hour?",
          options: ["12", "5", "60"],
          correct: 0,
          why: "60 divided by 5 is 12."
        },
        fact: "60 divides evenly by 2, 3, 4, 5, 6, 10, 12, 15, 20 and 30.",
        words: [["divide", "to share into equal groups"]]
      },
      {
        say: "Sumer is credited with many firsts. Be careful. Some firsts credited to Sumer came later or happened elsewhere. A good historian checks the evidence.",
        svg: smFirstsSVG(),
        fact: "Sumer is credited with many firsts, but some were developed later or elsewhere.",
        words: [["credited", "given the praise for something"]]
      }
    ],
    do: {
      engine: "claim",
      cfg: {
        title: "Who invented it?",
        questions: [
          CL("Zayn says: The Sumerians invented the wheel for sure.", "Is Zayn right?", "Not for sure. The oldest wheel found so far is from central Europe", [["Yes. Nobody else had wheels", "false-certainty"], ["Yes. It was found in Sumer", "false-certainty"]], "The oldest wheel found so far comes from central Europe. Sumerians used wheels for pots and carts.", "WHE-INV"),
          CL("Leila says: Our 60-minute hour goes back to Sumer.", "Is Leila right?", "Yes. It is usually traced to Sumer about 3000 BCE", [["No. It was invented last year", "false-certainty"], ["No. It came from Rome", "civ-mix"]], "The 60-minute hour and 60-second minute are usually traced to Sumer.", "WHE-INV"),
          CL("Ben says: A mould helped make bricks quickly.", "Is Ben right?", "Yes. One worker could make ten or more at a time", [["No. Bricks were never made in moulds", "false-certainty"], ["No. Only one brick a week", "number-swap"]], "Moulds let one worker make ten or more bricks.", "WHE-INV")
        ]
      }
    },
    quiz: [
      Q("About when was the potter's wheel in use in Sumer?", "About 3500 BCE", [["About 350 BCE", "number-swap"], ["About 1350 CE", "number-swap"]], "The potter's wheel dates to about 3500 BCE.", "WHE-INV"),
      Q("What did a mould help Sumerian workers do?", "Make many bricks of the same shape", [["Cut wool", "tool-guess"], ["Grind barley", "tool-guess"]], "A mould shapes bricks. One worker could make ten or more.", "WHE-INV"),
      Q("How many seconds are in a minute, a habit that goes back to Sumer?", "60", [["100", "number-swap"], ["24", "number-swap"]], "A minute has 60 seconds.", "WHE-INV"),
      Q("How many groups of 12 make 60?", "5", [["6", "number-swap"], ["12", "number-swap"]], "5 times 12 is 60.", "WHE-INV"),
      Q("Where was the oldest wheel found so far?", "Central Europe", [["Sumer", "place-swap"], ["Egypt", "place-swap"]], "The oldest wheel found so far comes from central Europe.", "WHE-INV"),
      Q("What did the Sumerians count in?", "Sixties", [["Hundreds only", "number-swap"], ["Twelves only", "number-swap"]], "Sumerians used a base-60 system.", "HIST-INV", true)
    ]
  });
})();
