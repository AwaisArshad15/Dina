// The Maya, levels 6 to 12: city-states, books and glyphs, counting people, the ball court, trade and roads, three ages, what we know.

function mcCourtSVG(cap) {
  let s = tpBg(cap, "#cfe6f2", "#f1f6e6") + '<rect x="0" y="150" width="400" height="60" fill="#c9b27a"/>';
  s += '<rect x="40" y="96" width="320" height="54" fill="#bfae8a" stroke="' + INK + '" stroke-width="2.2"/><rect x="40" y="96" width="320" height="10" fill="#a89870"/>';
  s += '<g data-seq="0/3" data-rise="0" data-ms="500"><circle cx="150" cy="170" r="8" fill="#6b4a2a" stroke="' + INK + '" stroke-width="2"/></g>';
  s += '<g class="mwalk" data-walkms="5200"><circle cx="210" cy="170" r="8" fill="#6b4a2a" stroke="' + INK + '" stroke-width="2"/></g>';
  s += '<g data-seq="1/3" data-rise="8" data-ms="600">' + kFigure(110, 196, 0.8, { robe: "#f2ead6", trim: "#2f5fd0", dir: 1 }) + "</g>";
  s += '<g data-seq="2/3" data-rise="8" data-ms="600">' + kFigure(300, 196, 0.8, { robe: "#f2ead6", trim: "#c8432f", dir: -1 }) + "</g>";
  return s + pill(200, 76, "The Great Ball Court at Chichén Itzá", 13) + kCap(cap);
}

function mcGlyphSVG(cap) {
  let s = tpBg(cap, "#f1e8d4", "#f8f1e2") + '<rect x="70" y="52" width="260" height="130" rx="10" fill="#efe4cf" stroke="' + INK + '" stroke-width="2.4"/><path d="M200 52v130" stroke="' + INK + '" stroke-width="2" stroke-dasharray="4 5"/>';
  [[104, 84], [152, 84], [104, 124], [152, 124], [232, 84], [280, 84], [232, 124], [280, 124]].forEach(function (p, i) {
    s += '<g data-seq="' + (i % 4) + '/4" data-rise="4" data-ms="500"><rect x="' + (p[0] - 16) + '" y="' + (p[1] - 16) + '" width="34" height="32" rx="9" fill="#d9bd84" stroke="' + INK + '" stroke-width="2"/><circle cx="' + p[0] + '" cy="' + (p[1] - 2) + '" r="5" fill="' + INK + '"/><path d="M' + (p[0] - 8) + " " + (p[1] + 8) + "q8 6 16 0" + '" fill="none" stroke="' + INK + '" stroke-width="2"/></g>';
  });
  return s + pill(200, 38, "Glyphs on bark paper", 13) + kCap(cap);
}

(function () {
  const MY = TOPICS.filter(function (t) { return t.id === "his-maya"; })[0];
  MY.sources.push(
    { id: "HIST-MAYA2", text: "History.com, Maya: the Classic Period began around AD 250; Classic Maya civilisation grew to some 40 cities including Tikal, Copán, Calakmul and Palenque, each with between 5,000 and 50,000 people; the Maya population may have reached 2 million or as many as 10 million; kings, called kuhul ajaw or holy lords, claimed kinship with gods and passed on power by inheritance (checked 22 Dec 2026).", url: "https://www.history.com/topics/central-america/maya" },
    { id: "LUMEN-CLASSIC", text: "Lumen Learning, The Classic Period of the Maya: the Classic Maya were a set of independent city-states of varying power compared by historians with Classical Greece and Renaissance Italy; some cities were joined by straight limestone causeways called sacbeob; the Maya traded long distance with other Mesoamerican cultures and between city-states (checked 22 Dec 2026).", url: "https://courses.lumenlearning.com/suny-hccc-worldcivilization/chapter/the-classic-period-of-the-maya/" },
    { id: "UEN-MAYA", text: "UEN Pressbooks, World History, The Maya: in the Late Classic period Tikal reached a population of 80,000 by CE 750 while its rival Calakmul reached 50,000; the king was a hereditary ruler at the top of a steep social hierarchy; a long drought in the early ninth century and its effects contributed to big population losses (checked 22 Dec 2026).", url: "https://uen.pressbooks.pub/worldhistory1/chapter/the-maya/" },
    { id: "MET-BALL", text: "Metropolitan Museum of Art, The Mesoamerican Ballgame: the ballgame used solid rubber balls and players hit the ball with the trunk of the body, often the hip; the earliest known ballcourt dates to about 1400 BC; ballcourts stood near important temples in the ceremonial centre; the largest known ballcourt is at Chichén Itzá, 316 feet (96.5 metres) long and 98 feet (30 metres) wide; the game was probably played by people of all ranks (checked 22 Dec 2026).", url: "https://www.metmuseum.org/en/essays/the-mesoamerican-ballgame" },
    { id: "UNC-CODICES", text: "University of North Carolina Maya exhibit, Codices: Maya books were made of amate paper from fig-tree bark coated with plaster and folded like a screen; because of time and the Spaniards' destruction, notably the burning of 1562 under Fray Diego de Landa, only three pre-Hispanic codices of undisputed authenticity survive: Dresden, Paris and Madrid; the Grolier codex is thought by a majority of scholars to be authentic (checked 22 Dec 2026).", url: "https://exhibits.lib.unc.edu/exhibits/show/maya/codices" },
    { id: "EBSCO-GLYPH", text: "EBSCO Research Starters, Maya script: Maya writing was a sophisticated hieroglyphic system used by the civilisation from about 250 to 900 CE; knowledge of writing was closely guarded by the elite; many bark-paper books were burned as heretical and four pre-contact books are known to survive: Madrid, Dresden, Paris and Grolier (checked 22 Dec 2026).", url: "https://ebsco.com/research-starters/communication-and-mass-media/maya-script-mayan-hieroglyphic-writing" },
    { id: "BIGTHINK-GLYPH", text: "Big Think, Maya codex almanac: scholars deciphered the Maya writing system in the 1980s; around 15 per cent of glyphs remain undeciphered; Maya writing appears on temples, monuments and pottery as well as in codices (secondary source, checked 22 Dec 2026).", url: "https://bigthink.com/the-past/maya-codex-almanac/" }
  );

  MY.levels.push({
    n: 6, think: "compare", skill: "city-states",
    lesson: [
      { say: "The Maya were not one country. They had many cities. Each was ruled by its own king. Historians compare them to the city-states of Ancient Greece.", svg: tpPlaces("Some Maya cities", [["Tikal", 180, 80, "r"], ["Calakmul", 130, 100, "l", "#c8432f"], ["Palenque", 90, 140, "r"], ["Copán", 250, 160, "r"], ["Chichén Itzá", 280, 66, "r"]], { sky: "#e4eef4", land: "#c8d9a0", sea: "M300 44h100v166H340Z" }), predict: P("Were the Maya one single country?", ["No, many city-states", "Yes, one empire", "Yes, one city"], 0, "The Classic Maya were independent city-states."), fact: "The Classic Maya were a set of independent city-states of varying power.", words: [["city-state", "a city with its own ruler and lands"]] },
      { say: "How big was it all? The Classic Period began around AD 250. It grew to some forty cities. Each city held between five thousand and fifty thousand people.", svg: tpBars("People in a Maya city", [["Smallest", 5000, "#8a4a9e"], ["Largest", 50000, "#17856b"]], 55000), predict: P("About how many Maya cities were there?", ["About 40", "About 4", "About 4,000"], 0, "Classic Maya civilisation grew to some 40 cities."), fact: "The Classic Maya had some 40 cities, with 5,000 to 50,000 people each.", words: [["Classic Period", "the time from about AD 250 when Maya cities grew greatest"]] },
      { say: "Who ruled? A king at the top. His title meant holy lord. He claimed kinship with the gods. His power passed down in the family.", svg: tpCards("Maya kingship", [["King", "Holy lord|Kin to gods"], ["Heir", "Power passed|down in the family"]]), fact: "Maya kings were called holy lords and power passed down in the family.", words: [["hereditary", "passed down from parent to child"]] },
      { say: "Cities were rivals. Tikal and Calakmul were two great rivals in the lowlands. Some cities were linked by straight stone roads called sacbeob.", svg: tpChain(["Many separate cities", "Tikal and Calakmul rival each other", "Stone causeways join some cities"]), fact: "Some cities were joined by straight limestone causeways called sacbeob.", words: [["causeway", "a raised road"], ["rival", "someone you compete with"]] },
      { say: "So the Maya world was a patchwork. It was like Greece, with many powers sharing a language and ideas, and not like Egypt, with one king over a river valley.", svg: tpCards("Maya and Egypt", [["Maya", "Many city-states|Many kings"], ["Egypt", "One land|One pharaoh"]]), fact: "Historians compare the Maya city-states with Classical Greece.", words: [["patchwork", "many different pieces joined together"]] }
    ],
    do: { engine: "explain", cfg: { title: "Many Maya cities", hint: "Think about kings and cities.", cases: [
      { story: "Compare the Maya with one single kingdom.", slots: [
        SL("The Maya were...", "many city-states", [["one empire", "false-certainty"], ["one village", "scale-swap"]], "Each had its own ruler."),
        SL("A Maya king was called a...", "holy lord", [["pharaoh", "ruler-mix"], ["emperor of Rome", "ruler-mix"]], "Kuhul ajaw."),
        SL("A king's power was...", "passed down in the family", [["won in a vote", "false-certainty"], ["sold to the highest bidder", "false-certainty"]], "Hereditary."),
        SL("A straight limestone road was a...", "sacbe", [["canal", "word-guess"], ["temple", "word-guess"]], "Plural sacbeob.")] },
      { story: "Check how big the Maya world was.", slots: [
        SL("The Classic Period began about...", "AD 250", [["AD 2500", "number-swap"], ["250 BC", "time-direction"]], "Before the cities left in AD 900."),
        SL("Classic Maya cities numbered about...", "40", [["4", "number-swap"], ["400,000", "number-swap"]], "Some forty."),
        SL("A big city could hold up to about...", "50,000 people", [["500 people", "number-swap"], ["50 million people", "number-swap"]], "Five to fifty thousand."),
        SL("Two great rival cities were Tikal and...", "Calakmul", [["Giza", "place-swap"], ["Rome", "place-swap"]], "Both in the lowlands.")] }
    ] } },
    quiz: [
      Q("What were the Classic Maya like politically?", "Many independent city-states", [["One empire under one king", "false-certainty"], ["A single village", "scale-swap"]], "The Maya were independent city-states.", "LUMEN-CLASSIC"),
      Q("About how many cities did Classic Maya civilisation grow to?", "About 40", [["About 4", "number-swap"], ["About 4,000", "number-swap"]], "It grew to some 40 cities.", "HIST-MAYA2"),
      Q("When did the Classic Period begin?", "Around AD 250", [["Around 250 BC", "time-direction"], ["Around AD 2500", "number-swap"]], "The Classic Period began around AD 250.", "HIST-MAYA2"),
      Q("What was a Maya king's title?", "Holy lord", [["Pharaoh", "ruler-mix"], ["Consul", "ruler-mix"]], "Kings were called kuhul ajaw, holy lords.", "HIST-MAYA2"),
      Q("What were sacbeob?", "Straight limestone causeways", [["Gods", "word-guess"], ["Calendars", "word-guess"]], "Some cities were joined by sacbeob.", "LUMEN-CLASSIC"),
      Q("What was the Maya staple crop?", "Maize", [["Wheat", "crop-mix"], ["Rice", "crop-mix"]], "Maize was the staple crop.", "NSF-MILPA", true)
    ] });

  MY.levels.push({
    n: 7, think: "decode", skill: "glyphs-and-books",
    lesson: [
      { say: "The Maya wrote in glyphs. Each glyph is a little picture block. Blocks were read together to make words. They carved glyphs on temples and monuments and painted them on pots.", svg: mcGlyphSVG("Maya glyph blocks"), predict: P("Where did the Maya write glyphs?", ["Temples, monuments and pots", "Only on paper", "Only on gold"], 0, "Maya writing appears on temples, monuments and pottery."), fact: "Maya hieroglyphic writing was used from about 250 to 900 CE.", words: [["glyph", "a carved or painted picture sign that stands for a sound or word"]] },
      { say: "They also made books. The paper came from the inner bark of a fig tree. It was coated in plaster and folded like a screen.", svg: tpChain(["Pound fig-tree bark into paper", "Coat it with plaster", "Fold it like a screen", "Paint glyphs on it"]), fact: "Maya books were made of paper from fig-tree bark, coated with plaster and folded like a screen.", words: [["codex", "an old hand-made book"]] },
      { say: "Who could read? Only a few. Knowledge of writing was closely guarded by the elite. Scribes did the work.", svg: tpPeople("Scribes and the elite", "Few could read", 3, [null, null, null]), fact: "Knowledge of Maya writing was a closely guarded secret of the elite.", words: [["scribe", "a person trained to write"]] },
      { say: "Then the Spanish came. Many books were burned. In 1562 Friar Diego de Landa burned a great many. Only a few books escaped.", svg: tpBars("Maya books today", [["Thousands once", 100, "#8a4a9e"], ["Four survive", 4, "#c8432f"]], 110), predict: P("About how many pre-Spanish Maya books survive?", ["Four", "Four thousand", "None"], 0, "Four pre-contact codices are known to survive."), fact: "Only four pre-contact Maya books are known to survive.", words: [["survive", "to live or last through something"]] },
      { say: "The survivors are named after cities where they now rest. Dresden, Paris and Madrid. A fourth, the Grolier Codex, was long doubted but most scholars now accept it.", svg: tpCards("Surviving Maya books", [["Dresden", "Germany"], ["Paris", "France"], ["Madrid", "Spain"], ["Grolier", "Once doubted"]]), fact: "The surviving codices are named Dresden, Paris, Madrid and Grolier.", words: [["authentic", "real and not a fake"]] }
    ],
    do: { engine: "sort", cfg: { title: "Maya writing", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Maya books were made from bark paper. Glyphs were carved or painted.",
      bins: [{ id: "book", label: "Part of a Maya book" }, { id: "carve", label: "Carved or painted elsewhere" }],
      items: [{ id: "bark", label: "Fig-tree bark paper", icon: "paper", bin: "book" }, { id: "plaster", label: "Plaster coating", icon: "paper", bin: "book" }, { id: "fold", label: "Screen-fold pages", icon: "paper", bin: "book" }, { id: "temple", label: "Glyphs on a temple", icon: "block", bin: "carve" }, { id: "pot", label: "Glyphs on a pot", icon: "tablet", bin: "carve" }] } },
    quiz: [
      Q("What was Maya book paper made from?", "Fig-tree bark", [["Papyrus reeds", "material-swap"], ["Cotton", "material-swap"]], "Maya books used paper from fig-tree bark.", "UNC-CODICES"),
      Q("How were Maya books folded?", "Like a screen", [["Rolled into scrolls", "form-swap"], ["Bound like a modern book", "form-swap"]], "They were folded like a screen.", "UNC-CODICES"),
      Q("Who could read Maya writing?", "A few, mostly the elite", [["Everybody", "false-certainty"], ["Nobody", "false-certainty"]], "Knowledge of writing was closely guarded by the elite.", "EBSCO-GLYPH"),
      Q("What happened to many Maya books?", "Many were burned", [["They were sold in Egypt", "place-swap"], ["They were all kept safe", "false-certainty"]], "Many were destroyed, notably in 1562.", "UNC-CODICES"),
      Q("How many pre-Spanish Maya books are known to survive?", "Four", [["Four thousand", "number-swap"], ["None", "false-certainty"]], "Four pre-contact books survive.", "EBSCO-GLYPH"),
      Q("What does the shell symbol mean in Maya numbers?", "Zero", [["Five", "number-swap"], ["Twenty", "number-swap"]], "The shell stood for zero.", "MAA-CYCLES", true)
    ] });

  MY.levels.push({
    n: 8, think: "calculate", skill: "city-sizes",
    lesson: [
      { say: "Let's compare two rivals. Tikal reached about eighty thousand people by AD 750. Calakmul reached about fifty thousand.", svg: tpBars("People by AD 750", [["Tikal", 80000, "#17856b"], ["Calakmul", 50000, "#c8432f"]], 90000), predict: P("Which city was bigger?", ["Tikal", "Calakmul", "The same"], 0, "Tikal had about 80,000 and Calakmul about 50,000."), fact: "By AD 750 Tikal had about 80,000 people and Calakmul about 50,000.", words: [["population", "the number of people in a place"]] },
      { say: "How many more? Eighty thousand minus fifty thousand. That is thirty thousand more people in Tikal.", svg: tpBars("The difference", [["Tikal", 80000, "#17856b"], ["Calakmul", 50000, "#c8432f"], ["Difference", 30000, "#f0b429"]], 90000), predict: P("What is 80,000 minus 50,000?", ["30,000", "130,000", "3,000"], 0, "80,000 minus 50,000 is 30,000."), fact: "80,000 minus 50,000 is 30,000.", words: [["difference", "how much more one amount is than another"]] },
      { say: "Together the two cities held 130,000 people. That is more than many modern towns. And they were only two of about forty Maya cities.", svg: tpBars("Two cities together", [["Tikal", 80000, "#17856b"], ["Calakmul", 50000, "#c8432f"], ["Both", 130000, "#8a4a9e"]], 140000), predict: P("What is 80,000 plus 50,000?", ["130,000", "30,000", "13,000"], 0, "80,000 plus 50,000 is 130,000."), fact: "Tikal and Calakmul together held about 130,000 people.", words: [["estimate", "a careful guess from the evidence"]] },
      { say: "These are estimates. Experts count houses and stone platforms and guess the people. Different experts give different numbers, so we say about.", svg: tpChain(["Count the houses", "Guess people per house", "Add them up", "Say about, not exactly"]), fact: "Population figures for Maya cities are estimates and sources differ.", words: [["platform", "a raised base for a house"]] },
      { say: "Over all the Maya lands, the people may have numbered two million, or even ten million. A very wide range tells us how uncertain the guess is.", svg: tpBars("Maya population (estimates)", [["Low guess", 2000000, "#8a4a9e"], ["High guess", 10000000, "#17856b"]], 11000000), fact: "The Maya population may have reached 2 million or as many as 10 million.", words: [["range", "from the lowest to the highest"]] }
    ],
    do: { engine: "predict", cfg: { title: "Count the cities", beats: [
      { say: "Tikal had about 80,000 people. Calakmul had about 50,000.", svg: tpBars("Two cities", [["Tikal", 80000, "#17856b"], ["Calakmul", 50000, "#c8432f"]], 90000), reveal: tpBars("The difference", [["Tikal", 80000, "#17856b"], ["Calakmul", 50000, "#c8432f"], ["More", 30000, "#f0b429"]], 90000), predict: P("How many more people lived in Tikal?", ["30,000", "130,000", "3,000"], 0, "80,000 minus 50,000 is 30,000.") },
      { say: "Add both cities together.", svg: tpBars("Two cities", [["Tikal", 80000, "#17856b"], ["Calakmul", 50000, "#c8432f"]], 140000), reveal: tpBars("Both", [["Tikal", 80000, "#17856b"], ["Calakmul", 50000, "#c8432f"], ["Both", 130000, "#8a4a9e"]], 140000), predict: P("How many people lived in both?", ["130,000", "30,000", "13,000"], 0, "80,000 plus 50,000 is 130,000.") }
    ] } },
    quiz: [
      Q("About how many people did Tikal have by AD 750?", "About 80,000", [["About 800", "number-swap"], ["About 8 million", "number-swap"]], "Tikal reached about 80,000.", "UEN-MAYA"),
      Q("About how many people did Calakmul have?", "About 50,000", [["About 500", "number-swap"], ["About 5 million", "number-swap"]], "Calakmul reached about 50,000.", "UEN-MAYA"),
      Q("How many more people lived in Tikal than Calakmul?", "About 30,000", [["About 130,000", "calc-slip"], ["About 3,000", "calc-slip"]], "80,000 minus 50,000 is 30,000.", "UEN-MAYA"),
      Q("How many people lived in both cities together?", "About 130,000", [["About 30,000", "calc-slip"], ["About 13,000", "calc-slip"]], "80,000 plus 50,000 is 130,000.", "UEN-MAYA"),
      Q("Why do we say about for Maya populations?", "They are estimates", [["Nobody lived there", "false-certainty"], ["The cities were secret", "false-certainty"]], "Experts estimate from houses and platforms.", "HIST-MAYA2"),
      Q("What is the Maya number system based on?", "Groups of 20", [["Groups of 10", "number-swap"], ["Groups of 60", "number-swap"]], "The Maya counted in base 20.", "MAA-CYCLES", true)
    ] });

  MY.levels.push({
    n: 9, think: "imagine", skill: "ball-court",
    lesson: [
      { say: "Imagine a day at the ball court. Two teams. A heavy rubber ball. No hands allowed. Players hit the ball with their hips.", svg: mcCourtSVG("A game with a rubber ball"), predict: P("What part of the body did players usually use?", ["The hip", "The hands", "The head only"], 0, "Players hit the ball with the trunk of the body, often the hip."), fact: "Players hit the solid rubber ball with the trunk of the body, often the hip.", words: [["rubber", "a stretchy material made from the sap of certain plants"]] },
      { say: "The ball court at Chichén Itzá is the biggest known. It is about 97 metres long and 30 metres wide. Stone sculptures decorate its walls.", svg: tpBars("The Great Ball Court (metres)", [["Length", 96.5, "#17856b"], ["Width", 30, "#8a4a9e"]], 100), fact: "The ball court at Chichén Itzá is 96.5 metres long and 30 metres wide.", words: [["court", "an area marked out for a game"]] },
      { say: "Ball courts stood by the big temples in the middle of a city. They were also used for feasts and ceremonies, not only games.", svg: tpCards("A court in the city centre", [["Temples", "Close to the court"], ["Court", "Games and ceremonies"]]), fact: "Ballcourts stood in the ceremonial centre near important temples.", words: [["ceremony", "a special event with set actions"]] },
      { say: "Very old. The oldest known ball court is about 3,400 years old, from 1400 BC. The game lasted for thousands of years across Mesoamerica.", svg: tpStrip("The ballgame through time", -1500, 1500, [["Oldest known court", -1400, -1000, "#8a4a9e"], ["Maya Classic Period", 250, 900, "#17856b"]], [["1400 BC", -1400], ["AD 250", 250], ["AD 900", 900]]), predict: P("About how old is the oldest known ball court?", ["About 3,400 years", "About 340 years", "About 34,000 years"], 0, "The earliest court dates to 1400 BC."), fact: "The earliest known ballcourt dates to about 1400 BC.", words: [["Mesoamerica", "the lands of Mexico and Central America before Spain came"]] },
      { say: "Who played? Probably people of all ranks, like sport today. But pictures show mostly the elite playing and watching.", svg: tpPeople("Players and watchers", "Sport for many", 4, [null, null, null, null]), fact: "The ballgame was probably played by people of all ranks, though images show elites.", words: [["rank", "a person's level in society"]] }
    ],
    do: { engine: "sort", cfg: { title: "At the ball court", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Players used the hip, not the hands.",
      bins: [{ id: "game", label: "Part of the game" }, { id: "no", label: "Not part of it" }],
      items: [{ id: "ball", label: "Rubber ball", icon: "balloon", bin: "game" }, { id: "hip", label: "Hitting with the hip", icon: "balloon", bin: "game" }, { id: "court", label: "A long stone court", icon: "block", bin: "game" }, { id: "paper", label: "Paper kite", icon: "paper", bin: "no" }, { id: "pen", label: "Ink pen", icon: "pen", bin: "no" }] } },
    quiz: [
      Q("What was the Maya ball made of?", "Solid rubber", [["Glass", "material-guess"], ["Gold", "material-guess"]], "The game used solid rubber balls.", "MET-BALL"),
      Q("How did players hit the ball?", "With the hip or trunk of the body", [["With a bat", "tool-guess"], ["With a stick of iron", "tool-guess"]], "Players used the trunk of the body, often the hip.", "MET-BALL"),
      Q("How long is the court at Chichén Itzá?", "About 97 metres", [["About 9.7 metres", "number-swap"], ["About 970 metres", "number-swap"]], "It is 96.5 metres long.", "MET-BALL"),
      Q("How wide is that court?", "About 30 metres", [["About 3 metres", "number-swap"], ["About 300 metres", "number-swap"]], "It is 30 metres wide.", "MET-BALL"),
      Q("About when is the earliest known ballcourt from?", "About 1400 BC", [["About AD 1400", "time-direction"], ["About 14,000 BC", "number-swap"]], "The earliest court dates to about 1400 BC.", "MET-BALL"),
      Q("Where is El Castillo?", "Chichén Itzá", [["Giza", "place-swap"], ["Ur", "place-swap"]], "El Castillo is the pyramid of Chichén Itzá.", "UNESCO-483", true)
    ] });

  MY.levels.push({
    n: 10, think: "trace", skill: "trade-and-roads",
    lesson: [
      { say: "The Maya traded far and wide. Long-distance trade linked their cities with other peoples of Mexico and Central America.", svg: tpPlaces("Trade routes", [["Maya cities", 230, 120, "r"], ["Central Mexico", 110, 80, "r", "#c8432f"], ["The coast", 330, 160, "l", "#2f7fc0"]], { sky: "#e4eef4", land: "#c8d9a0", sea: "M300 44h100v166H320Z" }), predict: P("Did the Maya trade with other peoples?", ["Yes, over long distances", "No, never", "Only with Egypt"], 0, "The Maya took part in long-distance trade."), fact: "The Maya traded over long distances with other Mesoamerican cultures.", words: [["trade", "buying, selling or swapping goods"]] },
      { say: "Roads helped. Some cities were joined by straight raised roads of limestone. These were the sacbeob.", svg: tpChain(["Cities need goods", "Straight limestone roads", "Goods and people move", "Cities stay joined"]), fact: "Some Maya cities were joined by straight limestone causeways called sacbeob.", words: [["limestone", "a pale rock made from tiny shells"]] },
      { say: "Roads and trade needed organising. Kings and nobles sat at the top of a steep social ladder. They controlled the big cities where goods arrived and were shared out.", svg: tpCards("A steep ladder", [["Kings", "At the top"], ["Nobles", "Next"], ["Everyone else", "Farmers and workers"]]), fact: "Maya kings sat at the top of a steep social hierarchy.", words: [["hierarchy", "a ladder of ranks from high to low"]] },
      { say: "Trade moved ideas too. The cities used a similar writing system, a calendar and a number system, even though they were separate states.", svg: tpCards("Shared across cities", [["Writing", "Glyphs"], ["Calendar", "260 and 365 days"], ["Numbers", "Base 20"]]), predict: P("What did Maya cities share?", ["Writing, calendars and numbers", "One king", "One language of Latin"], 0, "The Maya used the same kinds of calendars and numbers."), fact: "The Maya used complex calendars and a base 20 number system.", words: [["system", "a set of parts that work together"]] },
      { say: "So the picture is a web, not a single road. Many cities, many rulers, many roads and trade links joined by shared ideas.", svg: tpChain(["Many cities", "Trade and roads", "Shared ideas", "A web of city-states"]), fact: "Maya city-states were linked by trade routes.", words: [["web", "a network of connections"]] }
    ],
    do: { engine: "explain", cfg: { title: "Follow the trade", hint: "Think about roads and shared ideas.", cases: [
      { story: "Check how the Maya cities were linked.", slots: [
        SL("The Maya took part in...", "long-distance trade", [["no trade", "false-certainty"], ["trade only inside one city", "scale-swap"]], "With other Mesoamerican peoples."),
        SL("Some cities were joined by...", "limestone causeways", [["railways", "modern-guess"], ["tunnels under the sea", "false-certainty"]], "Sacbeob."),
        SL("Cities shared writing and...", "calendars", [["one king", "false-certainty"], ["one army", "false-certainty"]], "And numbers too."),
        SL("A good picture of the Maya is a...", "web of city-states", [["single road", "scale-swap"], ["lone island", "scale-swap"]], "Many linked cities.")] },
      { story: "Check the Maya trade claims.", slots: [
        SL("Trade moved goods and...", "ideas", [["nothing else", "false-certainty"], ["only gold", "material-guess"]], "Cities shared knowledge."),
        SL("The Maya number system used groups of...", "20", [["10", "number-swap"], ["60", "number-swap"]], "Base 20."),
        SL("Straight raised roads were called...", "sacbeob", [["milpa", "word-guess"], ["cenotes", "word-guess"]], "Limestone roads."),
        SL("A lesson fact must have a...", "source", [["guess", "false-certainty"], ["rumour", "false-certainty"]], "A place it comes from.")] }
    ] } },
    quiz: [
      Q("What joined some Maya cities?", "Straight limestone roads", [["Railways", "modern-guess"], ["Rivers of gold", "false-certainty"]], "Sacbeob joined some cities.", "LUMEN-CLASSIC"),
      Q("Who did the Maya trade with?", "Other Mesoamerican peoples", [["Only the Romans", "ruler-mix"], ["Nobody", "false-certainty"]], "They took part in long-distance trade.", "LUMEN-CLASSIC"),
      Q("What did Maya cities share?", "Calendars and numbers", [["One king", "false-certainty"], ["One army", "false-certainty"]], "They used complex calendars.", "LUMEN-CLASSIC"),
      Q("Which number system did the Maya use?", "Base 20", [["Base 10 only", "number-swap"], ["Base 60", "number-swap"]], "The Maya counted in groups of 20.", "MAA-CYCLES"),
      Q("Why is a fact in a lesson checked against a source?", "To be sure it is right", [["To make it longer", "motive-guess"], ["To decorate it", "motive-guess"]], "Sources let us check claims.", "LUMEN-CLASSIC"),
      Q("How many steps does El Castillo have in all?", "365", [["260", "number-swap"], ["20", "number-swap"]], "El Castillo has 365 steps in all.", "EXPLO-CASTILLO", true)
    ] });

  MY.levels.push({
    n: 11, think: "sequence", skill: "three-ages",
    lesson: [
      { say: "Maya history has three long ages. Preclassic, Classic and Postclassic. Think of them as early, middle and late.", svg: tpStrip("Maya ages (rounded)", -1000, 1600, [["Preclassic", -1000, 250, "#8a8f98"], ["Classic", 250, 900, "#17856b"], ["Postclassic", 900, 1500, "#c8761f"]], [["1000 BC", -1000], ["AD 250", 250], ["AD 900", 900]]), fact: "The Classic period ran from about AD 250 and the southern cities were left about AD 900.", words: [["Preclassic", "the early age before about AD 250"], ["Postclassic", "the late age after about AD 900"]] },
      { say: "Big cities grew early. Tikal was already a significant city by about 350 BC, long before the Classic Period began.", svg: tpCards("Early cities", [["Tikal", "Already important|by 350 BC"], ["Classic Period", "Began about AD 250"]]), fact: "Tikal was already a significant city by about 350 BC.", words: [["surprise", "something you did not expect"]] },
      { say: "In the middle age the cities grew great. Kings, glyphs, calendars and tall pyramids. Tikal and Calakmul rivalled each other.", svg: tpChain(["Cities grow", "Kings and glyphs", "Calendars and pyramids", "Tikal and Calakmul rivalled"]), predict: P("Which age came in the middle?", ["Classic", "Preclassic", "Postclassic"], 0, "The Classic age ran from about AD 250 to AD 900."), fact: "In the Classic Period the Maya built many city-states with a complex trade network.", words: [["flourish", "to grow strongly"]] },
      { say: "Then came a change. In the southern cities a long drought and other pressures left cities empty about AD 900. Chichén Itzá in the north kept growing.", svg: tpPlaces("North and south", [["South: cities left", 100, 150, "r", "#8a8f98"], ["North: Chichén Itzá", 250, 70, "r", "#c8432f"]], { sky: "#e4eef4", land: "#c8d9a0" }), fact: "In the early ninth century a long drought contributed to big population losses.", words: [["abandon", "to leave for good"]] },
      { say: "Put them in order. Early age, great middle age, change and a northern shift. People did not vanish. Millions of Maya live today.", svg: tpChain(["Preclassic: early big cities", "Classic: great city-states", "About AD 900: southern cities left", "Postclassic: the north continues"]), predict: P("Which came last of these?", ["The north continues", "Early big cities", "Great city-states"], 0, "The Postclassic age followed the southern collapse."), fact: "Many Maya people live today in Mexico and Central America.", words: [["continue", "to go on"]] }
    ],
    do: { engine: "sort", cfg: { title: "Early, middle or late?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Preclassic is first, Classic is middle, Postclassic is last.",
      bins: [{ id: "early", label: "Early (Preclassic)" }, { id: "mid", label: "Middle (Classic)" }, { id: "late", label: "Late (Postclassic)" }],
      items: [{ id: "mirador", label: "Early huge cities", icon: "block", bin: "early" }, { id: "tikal", label: "Tikal and Calakmul rival each other", icon: "block", bin: "mid" }, { id: "glyph", label: "Glyphs on monuments", icon: "tablet", bin: "mid" }, { id: "north", label: "Chichén Itzá grows", icon: "block", bin: "late" }, { id: "left", label: "Southern cities left empty", icon: "home", bin: "late" }] } },
    quiz: [
      Q("What were the three Maya ages called?", "Preclassic, Classic and Postclassic", [["Stone, Bronze and Iron", "civ-mix"], ["Old, New and Modern", "word-guess"]], "Historians use these three names.", "HIST-MAYA2"),
      Q("Which age came in the middle?", "The Classic", [["The Preclassic", "order-swap"], ["The Postclassic", "order-swap"]], "The Classic Period began about AD 250.", "HIST-MAYA2"),
      Q("About when were the southern cities left?", "About AD 900", [["About AD 90", "number-swap"], ["About AD 9000", "number-swap"]], "Most southern cities were left about AD 900.", "NG-COLLAPSE"),
      Q("Which city kept growing in the north?", "Chichén Itzá", [["Tikal", "place-swap"], ["Copán", "place-swap"]], "Maya civilisation kept growing in the north.", "NG-COLLAPSE"),
      Q("Did the Maya vanish?", "No, millions live today", [["Yes, completely", "false-certainty"], ["Only in stories", "false-certainty"]], "Many Maya people live today.", "NATURE-MAYA"),
      Q("What can a long drought cause?", "Less food and more fighting", [["More crops", "cause-swap"], ["Higher floods only", "cause-swap"]], "Drought and famine contributed to losses.", "UEN-MAYA", true)
    ] });

  MY.levels.push({
    n: 12, think: "distinguish", skill: "what-we-know",
    lesson: [
      { say: "For a long time nobody could read Maya glyphs. Scholars cracked the system in the 1980s. Since then Maya monuments have started to speak.", svg: mcGlyphSVG("Glyphs we can now read"), predict: P("When was Maya writing deciphered?", ["The 1980s", "The 1580s", "The 1780s"], 0, "Scholars deciphered the Maya writing system in the 1980s."), fact: "Scholars deciphered the Maya writing system in the 1980s.", words: [["decipher", "to work out the meaning of a code or writing"]] },
      { say: "We cannot read it all. About fifteen out of every hundred glyphs are still undeciphered. So some texts have gaps.", svg: tpBars("Glyphs we can read", [["Understood", 85, "#17856b"], ["Still unknown", 15, "#c8432f"]], 100, " in 100"), fact: "Around 15 per cent of Maya glyphs remain undeciphered.", words: [["gap", "a missing piece"]] },
      { say: "Books are a puzzle too. Most were burned or lost. Four survive. We read far more from stone monuments than from books.", svg: tpChain(["Thousands of books once", "Many burned or lost", "Four survive", "Stone carvings fill the gaps"]), fact: "Only four pre-contact Maya books survive.", words: [["monument", "a carved stone set up to remember something"]] },
      { say: "Now judge claims. A careful historian says what the evidence shows, and what it does not. Let's test some claims.", svg: tpChain(["What the evidence shows", "What it does not show", "A careful claim names both"]), fact: "A careful claim says what is known and what is not.", words: [["claim", "a statement that something is true"]] },
      { say: "The Maya story is one of many cities and many kings, writing and numbers, games and trade. It ended in the south about AD 900, but the people and their languages did not end.", svg: tpStrip("The Maya story (AD)", 0, 1000, [["Classic Maya", 250, 900, "#17856b"], ["Southern cities left", 800, 900, "#c8432f"]], [["250", 250], ["900", 900]]), fact: "Many Maya people live today in Mexico and Central America.", words: [["language", "the words and grammar a people speak"]] }
    ],
    do: { engine: "claim", cfg: { title: "Check the claims about the Maya", questions: [
      CL("Eli says: We can read every Maya glyph today.", "Is Eli right?", "No. About 15 in 100 are still unknown", [["Yes. All were read in the 1980s", "false-certainty"], ["Yes. Nobody ever read any", "false-certainty"]], "Around 15 per cent remain undeciphered.", "BIGTHINK-GLYPH"),
      CL("Fay says: Hundreds of Maya books survive in museums.", "Is Fay right?", "No. Only four survive", [["Yes. Thousands survive", "false-certainty"], ["Yes. Hundreds are in Egypt", "place-swap"]], "Four pre-contact books are known to survive.", "EBSCO-GLYPH"),
      CL("Gus says: The Maya were one country with one king.", "Is Gus right?", "No. They were many city-states", [["Yes. One king ruled all", "false-certainty"], ["Yes. Tikal ruled everything", "false-certainty"]], "Each city-state had its own king.", "LUMEN-CLASSIC")
    ] } },
    quiz: [
      Q("When did scholars decipher Maya writing?", "In the 1980s", [["In the 1380s", "number-swap"], ["In the 1880s", "number-swap"]], "The system was deciphered in the 1980s.", "BIGTHINK-GLYPH"),
      Q("About how much Maya writing is still unread?", "About 15 per cent", [["About 85 per cent", "number-swap"], ["All of it", "false-certainty"]], "Around 15 per cent remain undeciphered.", "BIGTHINK-GLYPH"),
      Q("How many pre-Spanish Maya books survive?", "Four", [["Four hundred", "number-swap"], ["Forty thousand", "number-swap"]], "Four pre-contact books survive.", "EBSCO-GLYPH"),
      Q("What do careful historians say?", "What is known and what is not", [["Only what is exciting", "motive-guess"], ["Whatever is popular", "motive-guess"]], "A careful claim names both.", "BIGTHINK-GLYPH"),
      Q("Are there Maya people alive today?", "Yes, millions", [["No, none", "false-certainty"], ["Only a few", "false-certainty"]], "Many Maya live in Mexico and Central America.", "NATURE-MAYA"),
      Q("What did the shell symbol stand for?", "Zero", [["One", "number-swap"], ["Five", "number-swap"]], "The shell was zero.", "MAA-CYCLES", true)
    ] });

  MY.status = "complete";
})();
