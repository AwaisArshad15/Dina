// Ancient Egypt, level 7: How did people live? Four moving scenes. Pictures are code-drawn sketches. Every claim has a source in the topic's list.

function lifeBase(cap, ground) {
  return kScene(cap, "#f8e6b8", "#fdf3d8") + kSun(354, 46, 14) + kHills(150, 3, 5, "#ecd49a") +
    '<rect x="0" y="168" width="400" height="42" fill="' + (ground || "#e3c98c") + '"/>';
}

function lifeHouseSVG() {
  const ink = "#1d2b3a";
  let s = lifeBase("A mud-brick house and street");
  s += '<rect x="96" y="82" width="170" height="90" fill="#d9b886" stroke="' + ink + '" stroke-width="2"/>' +
    '<rect x="90" y="74" width="182" height="10" fill="#c9a46b" stroke="' + ink + '" stroke-width="2"/>' +
    '<path d="M112 100h12M112 112h12M236 100h12M236 112h12" stroke="' + ink + '" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M168 172V128Q168 118 180 118Q192 118 192 128V172Z" fill="#6b4a2f" stroke="' + ink + '" stroke-width="1.8"/>';
  for (let i = 0; i < 6; i++) s += '<rect x="' + (272 + i * 6) + '" y="' + (166 - i * 15) + '" width="' + (46 - i * 6) + '" height="9" fill="#cfae78" stroke="' + ink + '" stroke-width="1.2" data-seq="' + i + '/6" data-rise="6" data-ms="400"/>';
  s += '<g data-delay="900" data-rise="8" data-ms="900"><path d="M110 74V52H214V74" fill="#e8d9a8" opacity=".9" stroke="' + ink + '" stroke-width="1.6"/>' +
    '<rect x="120" y="66" width="46" height="8" rx="4" fill="#f2ead6" stroke="' + ink + '" stroke-width="1.4"/><circle cx="116" cy="70" r="5" fill="#b8764a" stroke="' + ink + '" stroke-width="1.2"/>' +
    '<rect x="172" y="66" width="36" height="8" rx="4" fill="#f2ead6" stroke="' + ink + '" stroke-width="1.4"/><circle cx="168" cy="70" r="5" fill="#b8764a" stroke="' + ink + '" stroke-width="1.2"/></g>' +
    '';
  s += kTree(350, 178, 1.3) + kFigure(50, 190, 0.8, { walk: 70, walkMs: 5000, item: "jar", pose: "hold" }) +
    kFigure(340, 196, 0.7, { dir: -1, walk: 60, walkMs: 5200, walkDelay: 800, robe: "#e9d6a0", trim: "#2f7a9a" });
  return s + kCap("Home in an Egyptian town");
}

function lifeFoodSVG() {
  const ink = "#1d2b3a";
  let s = lifeBase("Bread, beer and fish", "#dcc283");
  s += '<path d="M40 172V138Q40 108 80 108Q120 108 120 138V172Z" fill="#c9784a" stroke="' + ink + '" stroke-width="2"/><path d="M62 172V150Q62 138 80 138Q98 138 98 150V172Z" fill="#3b2418"/>' +
    kFlame(80, 160, 0.7);
  for (let i = 0; i < 4; i++) s += '<ellipse cx="' + (52 + i * 18) + '" cy="100" rx="9" ry="6" fill="#d9a35a" stroke="' + ink + '" stroke-width="1.4" data-seq="' + i + '/4" data-rise="12" data-ms="700"/>';
  for (let i = 0; i < 3; i++) s += '<g data-at="beer" data-rise="6"><path d="M' + (140 + i * 26) + " 172c-12-4-12-30 0-34h14c12 4 12 30 0 34z" + '" fill="#b5703a" stroke="' + ink + '" stroke-width="1.6"/><path d="M' + (142 + i * 26) + " 138h10" + '" stroke="#f6e7b0" stroke-width="4" stroke-linecap="round"/></g>';
  s += '<g data-seq="0/3" data-rise="8" data-ms="700"><ellipse cx="300" cy="120" rx="16" ry="6" fill="#8fb4c8" stroke="' + ink + '" stroke-width="1.4"/><path d="M316 120l9-6v12z" fill="#8fb4c8" stroke="' + ink + '" stroke-width="1.2"/></g>' +
    '<g data-seq="1/3" data-rise="8" data-ms="700"><ellipse cx="338" cy="132" rx="16" ry="6" fill="#8fb4c8" stroke="' + ink + '" stroke-width="1.4"/><path d="M354 132l9-6v12z" fill="#8fb4c8" stroke="' + ink + '" stroke-width="1.2"/></g>' +
    '<path d="M286 106H374" stroke="#6b4a2f" stroke-width="3"/>';
  s += kFigure(262, 196, 0.8, { walk: 120, walkMs: 5200, item: "basket", pose: "hold" });
  return s + kCap("Bread, beer and fish");
}

function lifeClothSVG() {
  const ink = "#1d2b3a";
  let s = lifeBase("From flax to linen");
  for (let i = 0; i < 6; i++) s += '<g data-seq="' + i + '/6" data-rise="6" data-ms="500"><path d="M' + (28 + i * 14) + " 176V138" + '" stroke="#4f9a3a" stroke-width="2.4"/><circle cx="' + (28 + i * 14) + '" cy="134" r="4" fill="#6a8fe0" stroke="' + ink + '" stroke-width="1"/></g>';
  s += kFigure(160, 190, 0.85, { pose: "hold", robe: "#f2ead6" }) +
    '<path d="M176 148Q200 140 226 150" stroke="#f6f0dc" stroke-width="2.4" fill="none" data-delay="900" data-rise="4" data-ms="900"/>';
  s += '<rect x="248" y="96" width="120" height="78" rx="3" fill="none" stroke="#6b4a2f" stroke-width="5"/>';
  for (let i = 0; i < 9; i++) s += '<path d="M' + (258 + i * 12) + ' 100V170" stroke="#f6f0dc" stroke-width="1.6"/>';
  for (let i = 0; i < 5; i++) s += '<rect x="252" y="' + (164 - i * 12) + '" width="112" height="9" fill="#f2ead6" stroke="' + ink + '" stroke-width="1" data-seq="' + i + '/5" data-rise="4" data-ms="800" data-delay="1400"/>';
  s += kFigure(310, 200, 0.7, { dir: -1, robe: "#f2ead6", trim: "#2f7a9a" }).replace(/<g transform="translate\(310,200\)/, '<g transform="translate(386,200)');
  return s + kCap("Flax becomes thread, thread becomes cloth");
}

function lifeSenetSVG() {
  const ink = "#1d2b3a";
  let s = lifeBase("A game of senet");
  s += '<rect x="86" y="112" width="228" height="44" rx="3" fill="#e8d6a0" stroke="' + ink + '" stroke-width="2.4"/>';
  for (let r = 0; r < 3; r++) for (let c = 0; c < 10; c++) s += '<rect x="' + (90 + c * 22.4) + '" y="' + (115 + r * 13.4) + '" width="21" height="12.4" fill="' + ((r + c) % 2 ? "#f2e6bd" : "#dcc283") + '" stroke="' + ink + '" stroke-width=".8"/>';
  for (let i = 0; i < 10; i++) s += '<circle cx="' + (101 + i * 22.4) + '" cy="121" r="4.6" fill="' + (i % 2 ? "#1d2b3a" : "#fbfbf4") + '" stroke="' + ink + '" stroke-width="1.2" data-seq="' + i + '/10" data-rise="8" data-ms="400"/>';
  s += '<g data-at="sticks" data-rise="10"><path d="M184 80l16-14M196 84l22-10M212 86l14-6" stroke="#6b4a2f" stroke-width="5" stroke-linecap="round"/></g>';
  s += kFigure(50, 196, 0.9, { pose: "hold" }) + kFigure(352, 196, 0.9, { dir: -1, robe: "#e9d6a0", trim: "#2f7a9a", pose: "hold" });
  return s + kCap("Two players, thirty squares");
}

(function () {
  const EG = TOPICS.filter(function (t) { return t.id === "his-egypt"; })[0];
  EG.sources.push(
    { id: "TH100-HOUSE", text: "Teaching History 100 (British Museum object), A home for the afterlife: as rain was rare, Egyptian roofs were flat and gave an outdoor living and storage area; screened by reed mats, the family could sleep there in hot weather (checked 22 Dec 2026).", url: "https://teachinghistory100.org/objects/about_the_object/ancient_egyptian_house" },
    { id: "QUATR-HOUSE", text: "Quatr.us, clay model of an Egyptian house: houses were built of mud brick with wooden beams holding up a flat mud roof; in hot weather people slept and worked on the roof, reached by a mud-brick staircase or a ladder (checked 22 Dec 2026).", url: "https://quatr.us/?p=2580" },
    { id: "ENC-AMARNA", text: "Encyclopedia.com, Housing and Lighting: The Amarna House and Villa: in an Amarna house a staircase from the central hall led to the roof, which could be used for storage and cooking (checked 22 Dec 2026).", url: "https://encyclopedia.com/history/news-wires-white-papers-and-books/housing-and-lighting-amarna-house-and-villa" },
    { id: "AHS-HOUSING", text: "Ancient History Sites, Egyptian Houses, Villages and Household Equipment: the Workmen's Village at Amarna had seventy-two similarly designed houses along parallel streets, with ovens and querns in the outer or back areas (checked 22 Dec 2026).", url: "https://www.ancient-history-sites.com/egyptian/daily-life/housing/" },
    { id: "HARVARD-LIFE", text: "Harvard Giza Project, Daily Life in Ancient Egypt: the clearest evidence for daily life comes from archaeology and art, such as tomb scenes of baking bread, brewing beer, farming, butchering and fishing (checked 22 Dec 2026).", url: "https://giza.fas.harvard.edu/lessons/daily-life-in-ancient-egypt" },
    { id: "MET-LINEN", text: "The Met, Immaterial: Linen: linen is made from the flax plant and is very durable; in ancient Egypt it was likely women who spun and wove flax into linen (checked 22 Dec 2026).", url: "https://www.metmuseum.org/perspectives/articles/2022/8/immaterial-linen" },
    { id: "MET-LINEN-SHEET", text: "The Met, Length of Very Sheer Linen Cloth (New Kingdom): this fine sheet was woven from very thin thread spun from young flax, and would have taken months of constant work to weave (checked 22 Dec 2026).", url: "https://metmuseum.org/art/collection/search/545138" },
    { id: "MET-SENET", text: "The Met, Senet and Twenty Squares: senet was a popular board game for two players on a board of 30 squares, moved using casting sticks or bones; Tutankhamun was buried with five game boxes, and less wealthy people played on grids scratched into floors (checked 22 Dec 2026).", url: "https://www.metmuseum.org/en/perspectives/ancient-egypt-board-games" }
  );
  EG.levels.push({
    n: 7,
    think: "imagine",
    skill: "daily-life",
    lesson: [
      {
        say: "Let's visit an Egyptian town. Most houses were built from mud bricks dried in the sun. The roof was flat, because rain was rare. In hot weather the family slept up there, and they climbed a staircase to reach it.",
        svg: lifeHouseSVG(),
        predict: {
          q: "Where did families often sleep in hot weather?",
          options: ["On the flat roof", "In a boat", "In a cave"],
          correct: 0,
          why: "Rain was rare, so roofs were flat. Families could sleep up there, screened by reed mats."
        },
        fact: "Houses were built of mud brick with flat roofs. Rain was rare, so families used the roof to work, store things and sleep.",
        words: [["mud brick", "a brick made from Nile mud and dried in the sun"], ["roof", "the flat top of a house, used as extra living space"]],
        spots: [SF(0.4, 0.22, "The roof", "Rain was rare, so flat roofs were a useful place to work, store things and sleep."), SF(0.37, 0.58, "Mud-brick walls", "Houses were built of mud brick, with wooden beams holding up the roof."), SF(0.75, 0.6, "The staircase", "A mud-brick staircase, or sometimes a ladder, led up to the roof.")]
      },
      {
        say: "Look at a street of workers' houses. At Amarna there were seventy-two houses of the same design along parallel streets. Ovens and grinding stones were in the outer or back parts of each home.",
        draw: function (el) { return drawSteps(el, { steps: [
          { cap: "A street of workers' houses at Amarna.", svg: lifeHouseSVG() },
          { cap: "Ovens and grinding stones stood at the back or outside.", svg: lifeFoodSVG() }
        ] }); },
        fact: "The Workmen's Village at Amarna had 72 similar houses along parallel streets. Ovens and grinding stones were in outer or back areas.",
        words: [["Amarna", "an Egyptian city, and the site of a workers' village"]]
      },
      {
        say: "What did people eat? Tomb paintings show bakers, brewers, farmers, butchers and fishermen at work. Bread and beer were everyday foods. People also ate fish and vegetables.",
        svg: lifeFoodSVG(),
        predict: {
          q: "How do we know what Egyptians did each day?",
          options: ["From archaeology and tomb paintings", "From videos", "From newspapers"],
          correct: 0,
          why: "The clearest evidence comes from archaeology and art, such as tomb scenes of baking, brewing, farming and fishing."
        },
        fact: "Tomb scenes show people baking bread, brewing beer, farming, butchering and fishing. The best evidence is archaeology and art.",
        words: [["archaeology", "learning about the past by studying what people left behind"], ["brewing", "making beer"]],
        spots: [SF(0.2, 0.55, "The oven", "Bakers made bread in ovens. Tomb scenes show bread-making."), SF(0.57, 0.72, "Beer jars", "Brewing beer was shown in tomb scenes."), SF(0.86, 0.55, "Fish", "Fishing is shown in tomb scenes too.")]
      },
      {
        say: "Most clothes were made of linen. Linen comes from the flax plant. People spun the flax into thread and wove the thread into cloth. It was probably women who did this work. A very fine sheet could take months to weave.",
        svg: lifeClothSVG(),
        fact: "Linen comes from flax. It was probably women who spun and wove it. A very fine sheet could take months to weave.",
        words: [["flax", "a plant whose stem makes thread for linen"], ["linen", "cloth woven from flax"], ["loom", "a frame for weaving thread into cloth"]],
        spots: [SF(0.18, 0.7, "Flax plants", "Linen is made from the flax plant."), SF(0.78, 0.55, "The loom", "Thread was woven into cloth on a loom. Fine cloth took months.")]
      },
      {
        say: "Egyptians also played games. Senet was a popular board game for two players. The board had thirty squares. Players threw sticks or bones to see how far to move. Even Tutankhamun was buried with game boxes.",
        svg: lifeSenetSVG(),
        predict: {
          q: "How many squares did a senet board have?",
          options: ["Thirty", "Ten", "One hundred"],
          correct: 0,
          why: "A senet board had 30 squares. Players moved pieces using casting sticks or bones."
        },
        fact: "Senet was played by two people on a board of 30 squares. Tutankhamun was buried with five game boxes.",
        words: [["senet", "a popular Egyptian board game for two players"]],
        spots: [SF(0.5, 0.65, "The board", "A senet board had thirty squares."), SF(0.5, 0.35, "Casting sticks", "Players threw sticks or bones to decide how far to move.")]
      },
      {
        say: "So an Egyptian day had a home, food, clothes and play. We know about it from tomb paintings, models and what archaeologists dig up.",
        svg: chainSVG(["Mud-brick home with a flat roof", "Bread, beer and fish", "Linen from flax", "Games like senet"])
      }
    ],
    do: {
      engine: "sort",
      cfg: {
        title: "Egyptian day",
        prompt: "Tap an item. Then tap the group where it belongs.",
        afterPick: "Now tap the group where it belongs.",
        afterPick0: "Tap an item first.",
        hint: "Think about home, food, clothes and play.",
        bins: [{ id: "home", label: "Home" }, { id: "food", label: "Food" }, { id: "cloth", label: "Clothes and play" }],
        items: [
          { id: "brick", label: "Mud-brick walls", icon: "block", bin: "home" },
          { id: "roof", label: "Sleeping on the roof", icon: "home", bin: "home" },
          { id: "bread", label: "Baking bread", icon: "wheat", bin: "food" },
          { id: "beer", label: "Brewing beer", icon: "water", bin: "food" },
          { id: "linen", label: "Weaving linen", icon: "seedling", bin: "cloth" },
          { id: "senet", label: "Playing senet", icon: "tablet", bin: "cloth" }
        ]
      }
    },
    quiz: [
      { q: "Why were Egyptian roofs flat?", a: "Rain was rare", w: [{ t: "Because roofs were made of gold", tag: "treasure-guess" }, { t: "Because it snowed often", tag: "climate-mix" }], why: "Rain was rare, so flat roofs worked well. Families used them for work, storage and sleeping.", src: "TH100-HOUSE" },
      { q: "What were most Egyptian houses made of?", a: "Mud brick dried in the sun", w: [{ t: "Stone blocks like the pyramids", tag: "material-guess" }, { t: "Glass", tag: "material-guess" }], why: "Houses were built of mud brick with wooden beams. Stone was kept for temples and tombs.", src: "QUATR-HOUSE" },
      { q: "Which plant did Egyptians use to make linen?", a: "Flax", w: [{ t: "Cotton", tag: "plant-swap" }, { t: "Papyrus", tag: "plant-swap" }], why: "Linen is made from the flax plant.", src: "MET-LINEN" },
      { q: "How do we know about bread, beer and fishing in Egypt?", a: "From tomb scenes and archaeology", w: [{ t: "From modern films", tag: "modern-source" }, { t: "From a guess with no evidence", tag: "no-evidence" }], why: "Tomb scenes show baking, brewing, farming and fishing. Archaeology and art are the clearest evidence.", src: "HARVARD-LIFE" },
      { q: "How many squares did a senet board have?", a: "Thirty", w: [{ t: "Ten", tag: "number-swap" }, { t: "One hundred", tag: "number-swap" }], why: "A senet board had 30 squares.", src: "MET-SENET", spiral: true }
    ]
  });
})();
