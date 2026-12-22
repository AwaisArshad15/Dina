// Ancient Sumer, levels 8 and 9: daily life, gods and ziggurats. Code-drawn sketches. Every claim has a source in the topic's list.

function slBase(cap, top, bot) { return kScene(cap, top || "#f6e3b4", bot || "#fbf0d2"); }

function homesSVG() {
  let s = slBase("Two kinds of home") + '<rect x="0" y="150" width="400" height="60" fill="#d9bd84"/>';
  s += '<g data-seq="0/2" data-rise="8" data-ms="800"><path d="M40 150C40 90 150 90 150 150Z" fill="#c9b36a" stroke="' + INK + '" stroke-width="2.2"/>' +
    [60, 80, 100, 120].map(function (x) { return '<path d="M' + x + ' 150C' + x + " 112 " + (x + 20) + " 112 " + (x + 20) + ' 150" fill="none" stroke="' + INK + '" stroke-width="1.2" opacity=".6"/>'; }).join("") + '<rect x="84" y="124" width="22" height="26" rx="10" fill="#3a2a22"/></g>';
  s += '<g data-seq="1/2" data-rise="8" data-ms="800"><rect x="230" y="96" width="130" height="54" fill="#c9a06a" stroke="' + INK + '" stroke-width="2.2"/><rect x="278" y="118" width="26" height="32" fill="#3a2a22"/><path d="M226 96H364" stroke="' + INK + '" stroke-width="3"/></g>';
  return s + pill(95, 82, "Reed house", 13) + pill(295, 82, "Mud-brick house", 13) + kCap("Reeds from the marsh, bricks from river clay");
}

function foodSVG() {
  let s = slBase("What Sumerians ate", "#f6ead0", "#fbf3df") + '<rect x="0" y="146" width="400" height="64" fill="#d9bd84"/>';
  const items = [["Barley bread", 56, '<ellipse cx="56" cy="136" rx="30" ry="10" fill="#e2b66a" stroke="' + INK + '" stroke-width="2"/>'], ["Dates", 140, '<g fill="#8a4a2a" stroke="' + INK + '" stroke-width="1.4"><ellipse cx="124" cy="132" rx="7" ry="11"/><ellipse cx="140" cy="128" rx="7" ry="11"/><ellipse cx="156" cy="132" rx="7" ry="11"/></g>'], ["Fish", 224, '<path d="M200 130Q224 112 248 130Q224 148 200 130Z" fill="#8fb4c8" stroke="' + INK + '" stroke-width="2"/><path d="M248 130l14-10v20Z" fill="#8fb4c8" stroke="' + INK + '" stroke-width="2"/>'], ["Beer", 316, '<path d="M298 100h36l6 10v34q0 12-24 12t-24-12v-34Z" fill="#b8553a" stroke="' + INK + '" stroke-width="2"/>']];
  items.forEach(function (it, i) { s += '<g data-seq="' + i + '/4" data-rise="8" data-ms="600">' + it[2] + '<text class="svgt" x="' + it[1] + '" y="178" text-anchor="middle" style="font-size:13px">' + it[0] + "</text></g>"; });
  return s + kCap("Barley was the main grain");
}

function clothesSVG() {
  let s = slBase("What people wore") + '<rect x="0" y="160" width="400" height="50" fill="#d9bd84"/>';
  s += '<g data-seq="0/2" data-rise="8" data-ms="700">' + kFigure(120, 188, 1.15, { robe: "#efe6cf", trim: "#2f5fd0" }) + "</g><g data-seq=\"1/2\" data-rise=\"8\" data-ms=\"700\">" + kFigure(280, 188, 1.15, { robe: "#e9d6b8", trim: "#c8432f", item: "jar" }) + "</g>";
  return s + pill(120, 66, "Wool robe", 13) + pill(280, 66, "Wool or linen tunic", 13) + kCap("Wool was the most common cloth");
}

function gameBoardSVG() {
  let s = slBase("Royal Game of Ur", "#f2ead0", "#f8f2e0") + '<rect x="50" y="70" width="300" height="66" rx="6" fill="#26418a" stroke="' + INK + '" stroke-width="2.2"/>';
  const cells = [[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [0, 2], [1, 2], [2, 2], [3, 2], [6, 2], [7, 2]];
  cells.forEach(function (c, i) {
    s += '<rect data-seq="' + (i % 6) + '/6" data-rise="4" data-ms="500" x="' + (56 + c[0] * 37) + '" y="' + (74 + c[1] * 20) + '" width="33" height="17" rx="2" fill="#efe4cf" stroke="' + INK + '" stroke-width="1.2"/>';
  });
  [[78, 82], [152, 82], [78, 122], [263, 102]].forEach(function (p, i) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="' + (i < 2 ? "#c8432f" : "#f0b429") + '" stroke="' + INK + '" stroke-width="1.6"/>'; });
  return s + pill(200, 168, "Two players race their pieces", 13) + kCap("A board game from Ur");
}

function marketSVG() {
  let s = slBase("Silver and business") + '<rect x="0" y="160" width="400" height="50" fill="#d9bd84"/>';
  s += '<rect x="120" y="120" width="160" height="40" fill="#a67840" stroke="' + INK + '" stroke-width="2"/><path d="M170 96H230" stroke="' + INK + '" stroke-width="3"/><path d="M200 96V120" stroke="' + INK + '" stroke-width="3"/><path d="M170 96l-14 20h28Z M230 96l-14 20h28Z" fill="#fbfbf4" stroke="' + INK + '" stroke-width="1.6"/>';
  s += '<g data-seq="0/2" data-rise="8" data-ms="700">' + kFigure(80, 188, 1, { robe: "#f2ead6", trim: "#8a4a9e" }) + "</g><g data-seq=\"1/2\" data-rise=\"8\" data-ms=\"700\">" + kFigure(320, 188, 1, { robe: "#f2ead6", trim: "#4f9a3a", item: "basket", dir: -1 }) + "</g>";
  return s + pill(200, 70, "Silver was weighed", 13) + kCap("Buying and selling");
}

function loomSVG() {
  let s = slBase("Weaving cloth", "#f6e3b4", "#fbf0d2") + '<rect x="0" y="164" width="400" height="46" fill="#d9bd84"/>';
  s += '<rect x="130" y="52" width="140" height="8" fill="#8a5a2b" stroke="' + INK + '" stroke-width="1.6"/><rect x="130" y="150" width="140" height="8" fill="#8a5a2b" stroke="' + INK + '" stroke-width="1.6"/>';
  for (let k = 0; k < 14; k++) s += '<path d="M' + (138 + k * 9.5) + ' 60V150" stroke="#efe6cf" stroke-width="2"/>';
  for (let r = 0; r < 4; r++) s += '<path data-seq="' + r + '/4" data-rise="0" data-ms="600" d="M134 ' + (126 - r * 8) + 'H266" stroke="#c8432f" stroke-width="4"/>';
  s += '<g data-seq="0/2" data-rise="8" data-ms="700">' + kFigure(90, 190, 1, { robe: "#f2ead6", trim: "#8a4a9e" }) + "</g><g data-seq=\"1/2\" data-rise=\"8\" data-ms=\"700\">" + kFigure(310, 190, 1, { robe: "#f2ead6", trim: "#2f5fd0", dir: -1 }) + "</g>";
  return s + pill(200, 184, "About 10,000 weavers around Ur", 12) + kCap("Cloth was made by many hands");
}

function godsSVG() {
  const g = [["Nanna", "moon", 1], ["Utu", "sun", 2], ["Enki", "fresh water", 3], ["Enlil", "air and wind", 4], ["Inanna", "love and war", 5], ["Nisaba", "writing", 6]];
  let s = slBase("Gods of Sumer", "#efe9f6", "#f7f2fb");
  g.forEach(function (p, i) {
    const x = 14 + (i % 3) * 128, y = 44 + Math.floor(i / 3) * 80;
    let icon = "";
    if (i === 0) icon = '<path d="M' + (x + 20) + " " + (y + 8) + "a16 16 0 1 0 0 30a12 12 0 1 1 0-30Z" + '" fill="#f0e08a" stroke="' + INK + '" stroke-width="1.6"/>';
    if (i === 1) icon = '<circle cx="' + (x + 20) + '" cy="' + (y + 24) + '" r="10" fill="#f0b429" stroke="' + INK + '" stroke-width="1.6"/>';
    if (i === 2) icon = '<path d="M' + (x + 6) + " " + (y + 24) + "q7-9 14 0t14 0" + '" fill="none" stroke="#2f7fc0" stroke-width="4"/>';
    if (i === 3) icon = '<path d="M' + (x + 6) + " " + (y + 18) + "h22q8-8 4 0M" + (x + 8) + " " + (y + 28) + "h18" + '" fill="none" stroke="#6a7a8a" stroke-width="3.5" stroke-linecap="round"/>';
    if (i === 4) icon = '<path d="M' + (x + 20) + " " + (y + 8) + "l4 12h12l-10 8 4 12-10-8-10 8 4-12-10-8h12Z" + '" fill="#e0527a" stroke="' + INK + '" stroke-width="1.4"/>';
    if (i === 5) icon = '<rect x="' + (x + 8) + '" y="' + (y + 12) + '" width="24" height="20" rx="3" fill="#b8553a" stroke="' + INK + '" stroke-width="1.6"/>';
    s += '<g data-seq="' + i + '/6" data-rise="8" data-ms="500"><rect x="' + x + '" y="' + y + '" width="120" height="66" rx="10" fill="#fbfbf4" stroke="' + INK + '" stroke-width="2"/>' + icon +
      '<text class="svgt" x="' + (x + 76) + '" y="' + (y + 28) + '" text-anchor="middle" style="font-size:14px">' + p[0] + '</text><text class="svgt" x="' + (x + 60) + '" y="' + (y + 54) + '" text-anchor="middle" style="font-size:10.5px">god of ' + p[1].replace("fresh water", "fresh water").replace("love and war", "love and war") + "</text></g>";
  });
  return s.replace("god of writing", "goddess of writing").replace("god of love and war", "goddess of love and war") + kCap("Each god looked after a part of the world");
}

function patronSVG() {
  const c = [["Uruk", "Inanna"], ["Nippur", "Enlil"], ["Eridu", "Enki"], ["Ur", "Nanna"]];
  let s = slBase("A god for every city", "#f4ecd6", "#faf4e4");
  c.forEach(function (p, i) {
    const x = 20 + i * 94;
    s += '<g data-seq="' + i + '/4" data-rise="8" data-ms="600"><rect x="' + (x + 8) + '" y="100" width="62" height="56" fill="#c9a06a" stroke="' + INK + '" stroke-width="2"/><path d="M' + (x + 8) + " 100v-8h9v8h9v-8h9v8h9v-8h9v8" + '" fill="none" stroke="' + INK + '" stroke-width="1.6"/>' +
      '<text class="svgt" x="' + (x + 39) + '" y="130" text-anchor="middle" style="font-size:14px">' + p[0] + '</text><path d="M' + (x + 39) + ' 90V64" stroke="' + INK + '" stroke-width="2" stroke-dasharray="4 4"/><rect x="' + (x + 6) + '" y="42" width="66" height="22" rx="11" fill="#fbfbf4" stroke="' + INK + '" stroke-width="1.8"/><text class="svgt" x="' + (x + 39) + '" y="58" text-anchor="middle" style="font-size:13px">' + p[1] + "</text></g>";
  });
  return s + pill(200, 190, "Patron god above, city below", 12) + kCap("Each city had a patron god");
}

function zigSVG(k) {
  let s = slBase(["The ziggurat", "A priest serves the god", "Everyone gathers outside"][k - 1], "#f3e5bd", "#f9efd2") + '<rect x="0" y="162" width="400" height="48" fill="#d9bd84"/>';
  s += '<path d="M120 162H280V138H262V114H238V90H162V114H138V138H120Z" fill="#c46a46" stroke="' + INK + '" stroke-width="2.4"/><path d="M162 90H238V76H162Z" fill="#2f5fd0" stroke="' + INK + '" stroke-width="2"/><path d="M200 162V76" stroke="' + INK + '" stroke-width="1.6" stroke-dasharray="4 4" opacity=".5"/>';
  s += '<path d="M180 162l20-24 20 24" fill="none" stroke="' + INK + '" stroke-width="1.6" opacity=".6"/>';
  if (k === 2) s += '<g data-seq="0/1" data-rise="8" data-ms="700">' + kFigure(200, 76, 0.42, { robe: "#f6f0dc", trim: "#8a4a9e", item: "jar" }) + "</g>";
  if (k === 3) s += [60, 90, 310, 340].map(function (x, i) { return '<g data-seq="' + i + '/4" data-rise="8" data-ms="600">' + kFigure(x, 192, 0.7, { robe: "#f2ead6", trim: ["#2f5fd0", "#c8432f", "#4f9a3a", "#8a4a9e"][i], dir: x < 200 ? 1 : -1 }) + "</g>"; }).join("");
  return s + pill(200, 60, k === 1 ? "Temple at the top" : k === 2 ? "Priest" : "Courtyard", 12) + kCap(["A stepped tower with a temple on top", "Only priests went inside the temple", "People gathered at festivals"][k - 1]);
}

function smTempleSVG(k) {
  let s = slBase(["The statue in the inner room", "Washing and dressing", "Food for the god"][k - 1], "#f1e7d0", "#f8f2e2") + '<rect x="0" y="162" width="400" height="48" fill="#d4b890"/>';
  s += '<rect x="130" y="50" width="140" height="112" fill="#e4d2ac" stroke="' + INK + '" stroke-width="2.2"/><rect x="170" y="70" width="60" height="92" rx="4" fill="#26418a" stroke="' + INK + '" stroke-width="2"/>';
  s += '<rect x="186" y="84" width="28" height="48" rx="6" fill="#d9a14b" stroke="' + INK + '" stroke-width="2"/><circle cx="200" cy="78" r="11" fill="#e0b070" stroke="' + INK + '" stroke-width="2"/>';
  if (k >= 2) s += '<g data-seq="0/2" data-rise="8" data-ms="700">' + kFigure(110, 190, 0.85, { robe: "#f6f0dc", trim: "#8a4a9e", item: k === 3 ? "basket" : "jar" }) + "</g>";
  if (k === 3) s += '<g data-seq="1/2" data-rise="8" data-ms="700"><ellipse cx="260" cy="176" rx="22" ry="7" fill="#e2b66a" stroke="' + INK + '" stroke-width="1.6"/><path d="M300 150h24l4 8v14q0 10-16 10t-16-10v-14Z" fill="#b8553a" stroke="' + INK + '" stroke-width="1.6"/></g>';
  return s + pill(300, 196, ["Statue of the god", "Priests wash and dress it", "Bread, fruit, honey and beer"][k - 1], 12) + kCap(["The god lived in a statue", "Priests cared for the statue every day", "Meals were offered each day"][k - 1]);
}

function templeSteps() {
  return [
    { cap: "The god was thought to live in a statue in the innermost room of the temple. Ordinary people did not go inside to worship.", svg: smTempleSVG(1) },
    { cap: "Priests washed the statue, dressed it and perfumed it each day.", svg: smTempleSVG(2) },
    { cap: "They also fed it. Offerings included bread, cakes, fruit, honey, beer, wine and water.", svg: smTempleSVG(3) }
  ];
}

function zigLayersSVG() {
  let s = slBase("How the Ziggurat of Ur was built", "#f3e5bd", "#f9efd2") + '<path d="M100 190H300V150H270V114H236V84H164V114H130V150H100Z" fill="#b87850" stroke="' + INK + '" stroke-width="2.2"/>';
  s += '<g data-seq="0/3" data-rise="0" data-ms="700"><path d="M130 150H270V190H130Z" fill="#a8845c" opacity=".55"/></g>';
  s += '<path d="M100 190H300" stroke="#1a1a1a" stroke-width="4"/>';
  return s + pill(200, 66, "Mud-brick core", 12) + pill(88, 130, "Baked-brick skin", 12) + pill(318, 174, "Bitumen between bricks", 11) + kCap("About 2100 BCE, built by Ur-Nammu for the moon god Nanna");
}

(function () {
  const SU = TOPICS.filter(function (t) { return t.id === "his-sumer"; })[0];
  SU.sources.push(
    { id: "WHE-DAILY", text: "World History Encyclopedia, Daily Life in Ancient Mesopotamia: homes spread out from the temple and ziggurat; reed houses, sun-dried brick houses and temples of baked brick; barley was the chief grain, beer was used to pay wages; people also ate dates, figs, fish, goats, pigs and sheep; wool was the most common cloth; men wore robes or sheepskin skirts and women wool or linen tunics; upper-class boys went to school, and girls if their fathers wished; children played with toys and board games (checked 22 Dec 2026).", url: "https://www.worldhistory.org/article/680/" },
    { id: "PENN-GAMES", text: "Penn Museum Expedition, Mesopotamian City Life: about 10,000 women worked in the weaving industry around Ur about 2000 BCE; pottery and smelting were done outside the city walls; the Royal Game of Ur was a strategy race on a board of 16 squares joined to 8 more; toys included clay boats, model chariots and animal rattles (checked 22 Dec 2026).", url: "https://www.penn.museum/sites/expedition/mesopotamia/" },
    { id: "MET-DEITIES", text: "The Met, Mesopotamian Deities: every city had a patron god, such as An and Inanna at Uruk, Enlil at Nippur and Enki at Eridu; ordinary people had no direct contact with the great gods (checked 22 Dec 2026).", url: "https://www.metmuseum.org/essays/mesopotamian-deities" },
    { id: "WHE-RELIG", text: "World History Encyclopedia, Mesopotamian Religion: ordinary people did not enter the temple for worship but prayed at personal shrines, brought offerings and gathered for festivals in the courtyard; the god lived in a statue in the innermost room and priests washed, dressed, perfumed and fed it each day with bread, cakes, fruit, honey, beer, wine and water; Nanna was the moon god, Enlil lord of the air and king of the gods, Enki god of wisdom and fresh water, Inanna goddess of love, fertility and war, Utu the sun god, Nisaba goddess of writing; processions carried statues through the city (checked 22 Dec 2026).", url: "https://www.worldhistory.org/Mesopotamian_Religion/" }
  );

  SU.levels.push({
    n: 8,
    think: "imagine",
    skill: "daily-life",
    lesson: [
      {
        say: "Imagine a street in Sumer. The south had little stone or wood, so builders used what the land gave them. Some people lived in houses made of reeds from the marsh. Others lived in houses of sun-dried mud brick. Each house had one door to the outside.",
        svg: homesSVG(),
        predict: {
          q: "Why were Sumerian houses built of reeds and mud brick?",
          options: ["There was little stone or timber, but plenty of reeds and clay", "Reeds were made of gold", "Stone was forbidden"],
          correct: 0,
          why: "The south had little stone or timber, so people used riverbank clay and marsh reeds."
        },
        fact: "Homes were reed bundles or sun-dried brick because southern Mesopotamia had little stone or timber.",
        words: [["reed", "a tall plant that grows in marshes"], ["sun-dried brick", "a brick of clay baked hard by the sun"]]
      },
      {
        say: "What was for dinner? Barley was the main grain. People made flatbread from it. They ate dates, figs and fish, and kept goats, pigs and sheep. Beer was also made from barley.",
        svg: foodSVG(),
        fact: "Barley was the main grain. People ate bread, dates, figs and fish, and drank beer.",
        words: [["flatbread", "bread baked flat"], ["barley", "a grain used for bread, beer and wages"]]
      },
      {
        say: "What did people wear? Wool was the most common cloth. Men wore robes or skirts made of sheepskin. Women wore tunics of wool or linen. Linen cost more.",
        svg: clothesSVG(),
        fact: "Wool was the most common cloth. Men wore robes or sheepskin skirts and women wore wool or linen tunics.",
        words: [["tunic", "a simple loose shirt that reaches the knees"]]
      },
      {
        say: "Many people worked with cloth. Around Ur, about 4,000 years ago, roughly ten thousand women worked in weaving. Pottery and metal smelting were done outside the walls.",
        svg: loomSVG(),
        fact: "About 10,000 women worked in weaving around Ur about 2000 BCE. Pottery and smelting were done outside the city walls.",
        words: [["smelting", "heating rock to get metal out of it"]]
      },
      {
        say: "Children played too. Toys included clay boats, little model chariots and animal-shaped rattles. Families played the Royal Game of Ur. It is a race for two players on a board of sixteen squares joined to eight more.",
        svg: gameBoardSVG(),
        predict: {
          q: "How many players did the Royal Game of Ur have?",
          options: ["Two", "Twenty", "One"],
          correct: 0,
          why: "It was a strategy race for two players."
        },
        fact: "The Royal Game of Ur was a race for two players. Toys included clay boats, model chariots and animal rattles.",
        words: [["strategy", "a plan to win a game"]]
      },
      {
        say: "Buying and selling needed careful weighing. Silver was weighed out in units called shekels. Women could own land and run businesses.",
        svg: marketSVG(),
        fact: "Silver was weighed in shekels. Women could own land and run businesses.",
        words: [["shekel", "a Mesopotamian unit of weight for silver"]]
      }
    ],
    do: {
      engine: "sort",
      cfg: {
        title: "A day in Sumer",
        prompt: "Tap an item. Then tap the group where it belongs.",
        afterPick: "Now tap the group where it belongs.",
        afterPick0: "Tap an item first.",
        hint: "Think about homes, food and clothes or play.",
        bins: [{ id: "home", label: "Home" }, { id: "food", label: "Food" }, { id: "cloth", label: "Clothes and play" }],
        items: [
          { id: "reed", label: "Reed bundle house", icon: "home", bin: "home" },
          { id: "brick", label: "Sun-dried brick walls", icon: "block", bin: "home" },
          { id: "bread", label: "Barley flatbread", icon: "wheat", bin: "food" },
          { id: "fish", label: "Fish from the river", icon: "water", bin: "food" },
          { id: "wool", label: "A wool tunic", icon: "seedling", bin: "cloth" },
          { id: "game", label: "Royal Game of Ur", icon: "tablet", bin: "cloth" }
        ]
      }
    },
    quiz: [
      Q("What were some Sumerian houses made of?", "Reed bundles or sun-dried brick", [["Glass and steel", "material-guess"], ["Wood from tall forests", "material-guess"]], "Homes were made of reed bundles or sun-dried brick.", "WHE-DAILY"),
      Q("Which cloth was most common in Sumer?", "Wool", [["Silk", "material-guess"], ["Cotton from machines", "material-guess"]], "Wool was the most common cloth. Linen cost more.", "WHE-DAILY"),
      Q("Which drink did workers sometimes receive as pay?", "Beer", [["Orange juice", "modern-guess"], ["Cola", "modern-guess"]], "Beer was used to pay wages.", "WHE-DAILY"),
      Q("What did Sumerians weigh out when they bought things?", "Silver", [["Plastic coins", "modern-guess"], ["Paper notes", "modern-guess"]], "Silver was weighed out in shekels.", "PENN-GAMES"),
      Q("Which toy was shaped like an animal?", "A rattle", [["A television", "modern-guess"], ["A kite from paper", "modern-guess"]], "Children had clay boats, model chariots and animal rattles.", "PENN-GAMES"),
      Q("How many people play the Royal Game of Ur?", "Two", [["Ten", "number-swap"], ["One hundred", "number-swap"]], "It was a race for two players.", "PENN-GAMES", true)
    ]
  });

  SU.levels.push({
    n: 9,
    think: "interpret",
    skill: "gods-and-ziggurats",
    lesson: [
      {
        say: "Sumerians believed in many gods. Each city had its own patron god, who was thought to protect it. Inanna looked after Uruk. Enlil was the god of Nippur. Enki was the god of Eridu. Nanna was the moon god, and Ur was his city.",
        svg: patronSVG(),
        predict: {
          q: "What is a patron god?",
          options: ["A god who protects one city", "A god of the sea only", "A king's servant"],
          correct: 0,
          why: "Each city had a patron god who was thought to protect it."
        },
        fact: "Each city had its own patron god, such as Inanna at Uruk, Enlil at Nippur and Enki at Eridu.",
        words: [["patron god", "the god believed to protect one city"]]
      },
      {
        say: "The gods looked after parts of the world. Nanna was the moon god. Utu was the sun god. Enki was the god of wisdom and fresh water. Enlil was lord of the air and king of the gods. Inanna was goddess of love and war. Nisaba was goddess of writing.",
        svg: godsSVG(),
        fact: "Nanna was the moon god, Utu the sun god, Enki the god of fresh water, Enlil lord of the air, Inanna goddess of love and war, and Nisaba goddess of writing.",
        words: [["goddess", "a female god"]],
        spots: [SF(0.2, 0.3, "Nanna", "Nanna was the moon god."), SF(0.8, 0.3, "Enlil", "Enlil was lord of the air and king of the gods."), SF(0.8, 0.75, "Nisaba", "Nisaba was the goddess of writing.")]
      },
      {
        say: "Each city built a huge stepped tower called a ziggurat. A temple stood at the top. People thought it was the home of the city's god. Houses spread out from the temple in the middle.",
        svg: zigSVG(1),
        predict: {
          q: "What stood at the top of a ziggurat?",
          options: ["A temple", "A school", "A market"],
          correct: 0,
          why: "A ziggurat was topped by a temple or shrine."
        },
        fact: "A ziggurat was a stepped tower with a flat top for a temple, the home of the city's god.",
        words: [["ziggurat", "a stepped tower with a temple on top"]]
      },
      {
        say: "Inside the temple the god lived in a statue. Priests looked after it. Press Next step, or press Play all.",
        draw: function (el) { return drawSteps(el, { steps: templeSteps() }); },
        fact: "Priests washed, dressed, perfumed and fed the god's statue every day.",
        words: [["priest", "a person who served the gods in a temple"], ["offering", "a gift for a god"]]
      },
      {
        say: "What about ordinary people? They did not go inside the temple. They prayed at small shrines, brought offerings and gathered in the courtyard for festivals. Sometimes the statue of a god was carried through the city.",
        svg: zigSVG(3),
        fact: "Ordinary people prayed at personal shrines, brought offerings and gathered for festivals in the courtyard.",
        words: [["shrine", "a small holy place"], ["festival", "a special celebration"]]
      },
      {
        say: "The Ziggurat of Ur still stands in part. It was built about 2100 BCE by King Ur-Nammu for the moon god Nanna. Its core is mud brick, covered with baked brick. Black bitumen stuck the bricks together. The top stages did not survive, so the archaeologist Leonard Woolley rebuilt part of it.",
        svg: zigLayersSVG(),
        fact: "The Ziggurat of Ur was built about 2100 BCE for Nanna. Its core is mud brick with a skin of baked brick set in bitumen.",
        words: [["bitumen", "a black sticky tar used as glue"]]
      }
    ],
    do: {
      engine: "explain",
      cfg: {
        title: "Who is who?",
        hint: "Think about gods, cities and temples.",
        cases: [
          {
            story: "Match the god to the thing they looked after.",
            slots: [
              { lead: "Nanna was the god of the...", a: "moon", w: [{ t: "sea", tag: "role-swap" }, { t: "harvest of dates", tag: "role-swap" }], hint: "Ur's patron." },
              { lead: "Utu was the god of the...", a: "sun", w: [{ t: "moon", tag: "role-swap" }, { t: "wind", tag: "role-swap" }], hint: "It rises each day." },
              { lead: "Nisaba was the goddess of...", a: "writing", w: [{ t: "war only", tag: "role-swap" }, { t: "beer", tag: "role-swap" }], hint: "Scribes honoured her." },
              { lead: "Enlil was lord of the...", a: "air", w: [{ t: "tides", tag: "role-swap" }, { t: "mountains of snow", tag: "role-swap" }], hint: "King of the gods." }
            ]
          },
          {
            story: "Check how people used the temple.",
            slots: [
              { lead: "The god was believed to live in a...", a: "statue", w: [{ t: "pyramid", tag: "civ-mix" }, { t: "boat", tag: "silly-guess" }], hint: "In the innermost room." },
              { lead: "Who washed, dressed and fed the statue?", a: "Priests", w: [{ t: "Soldiers", tag: "role-swap" }, { t: "Farmers", tag: "role-swap" }], hint: "They served the god." },
              { lead: "Ordinary people gathered for festivals in the...", a: "courtyard", w: [{ t: "inner room", tag: "place-swap" }, { t: "library", tag: "silly-guess" }], hint: "Outside the temple." },
              { lead: "A stepped temple tower is called a...", a: "ziggurat", w: [{ t: "shaduf", tag: "word-guess" }, { t: "stylus", tag: "word-guess" }], hint: "Ur had a famous one." }
            ]
          }
        ]
      }
    },
    quiz: [
      Q("Who was the patron god of the city of Ur?", "Nanna, the moon god", [["Utu, the sun god", "role-swap"], ["Enki, the water god", "role-swap"]], "The Ziggurat of Ur was built for the moon god Nanna.", "LUMEN-ZIG"),
      Q("Where did Sumerians believe their god lived?", "In a statue in the temple", [["On top of a mountain only", "place-swap"], ["In the river", "place-swap"]], "The god lived in a statue in the innermost room of the temple.", "WHE-RELIG"),
      Q("Which people looked after the god's statue each day?", "Priests", [["Scribes", "role-swap"], ["Soldiers", "role-swap"]], "Priests washed, dressed, perfumed and fed the statue.", "WHE-RELIG"),
      Q("Which two gods did Uruk and Eridu look to as patrons?", "Inanna and Enki", [["Ra and Osiris", "civ-mix"], ["Zeus and Hera", "civ-mix"]], "Inanna was patron of Uruk and Enki of Eridu.", "MET-DEITIES"),
      Q("What held the baked bricks of the Ziggurat of Ur together?", "Bitumen", [["Butter", "silly-guess"], ["Modern cement", "modern-guess"]], "Baked bricks were laid in bitumen.", "LUMEN-ZIG"),
      Q("What did Sumerians call a stepped temple tower?", "A ziggurat", [["A pyramid", "word-guess"], ["A pagoda", "word-guess"]], "A ziggurat is a stepped structure with a temple on top.", "WHE-ZIG", true)
    ]
  });
})();
