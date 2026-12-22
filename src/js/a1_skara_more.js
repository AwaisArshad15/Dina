// Skara Brae, levels 6 to 12: same time elsewhere, village sums, food clues, fact or idea, a day, the heart of Orkney, what we know.

(function () {
  const SK = TOPICS.filter(function (t) { return t.id === "his-skara"; })[0];
  SK.sources.push(
    { id: "UNESCO-138", text: "UNESCO World Heritage Centre, Moenjodaro: the Indus civilisation flourished between 2,500 and 1,500 BC in the Indus valley (checked 21 Dec 2026).", url: "https://whc.unesco.org/en/list/138" },
    { id: "MET-UR", text: "Metropolitan Museum of Art, Ur: the Ziggurat: around 2100 BC Ur-Nammu of Ur built many temples including ziggurats (checked 21 Dec 2026).", url: "https://www.metmuseum.org/essays/ur-the-ziggurat" },
    { id: "HES-HNO", text: "Historic Environment Scotland, Heart of Neolithic Orkney: some 5,000 years ago the prehistoric people of the Orkney Islands began building extraordinary monuments out of stone; the World Heritage Site lies in a wider archaeological landscape rich with remains from Neolithic times and many later periods (checked 22 Dec 2026).", url: "https://www.historicenvironment.scot/protect-and-care/protected-historic-places/world-heritage-sites/heart-of-neolithic-orkney/" }
  );

  SK.levels.push({
    n: 6, think: "compare", skill: "same-time-elsewhere",
    lesson: [
      { say: "What else was happening? Put Skara Brae on a strip with the Great Pyramid, the Indus cities and Ur.", svg: tpStrip("Years BC", -3300, -1400, [["Skara Brae", -3100, -2500, "#17856b"], ["Indus cities", -2500, -1500, "#2f5fd0"]], [["3100", -3100], ["2500", -2500], ["1500", -1500]]), fact: "The Indus civilisation flourished between 2,500 and 1,500 BC.", words: [["civilisation", "a large, organised society"]] },
      { say: "The Great Pyramid was built about 2560 BC. Subtract: 3100 minus 2560 is 540. The village began about 540 years before it.", svg: tpBars("Years before the pyramid", [["Skara Brae began", 540, "#17856b"]], 600, " years"), predict: P("About how many years before the Great Pyramid did the village begin?", ["About 540 years", "About 54 years", "About 5,400 years"], 0, "3100 minus 2560 is 540."), fact: "Skara Brae was inhabited before the Egyptian pyramids were built.", words: [["subtract", "to take one number away from another"]] },
      { say: "The Indus cities began about the time the village was ending, around 2500 BC.", svg: tpStrip("Years BC", -3300, -2000, [["Skara Brae ends", -2500, -2480, "#17856b"], ["Indus cities begin", -2500, -2480, "#2f5fd0"]], [["2500", -2500]]), predict: P("Did the Indus cities begin before or after Skara Brae began?", ["After, about 600 years later", "Before", "At exactly the same time as it began"], 0, "The village began about 3100 BC and the Indus civilisation about 2500 BC."), fact: "The Indus civilisation flourished from 2,500 BC. Skara Brae was in use from about 3100 BC.", words: [["flourish", "to do very well"]] },
      { say: "The Ziggurat of Ur was built about 2100 BC. That is about 400 years after the village ended.", svg: tpBars("Years after the village ended", [["Ziggurat of Ur", 400, "#c8761f"]], 500, " years"), predict: P("What is 2500 minus 2100?", ["400", "600", "40"], 0, "2500 minus 2100 is 400."), fact: "Around 2100 BC Ur-Nammu of Ur built many temples, including ziggurats.", words: [["ziggurat", "a stepped temple tower"]] },
      { say: "So Britain had a stone village while Egypt built pyramids. Different places, different stories, one long timeline.", svg: tpChain(["3100 BC: village begins", "2560 BC: Great Pyramid", "2500 BC: village ends", "2100 BC: Ziggurat of Ur"]), fact: "Skara Brae flourished for centuries before construction began at Stonehenge.", words: [["timeline", "events placed in order"]] }
    ],
    do: { engine: "explain", cfg: { title: "Same time elsewhere", hint: "Subtract the dates to find the gaps.", cases: [
      { story: "How does Skara Brae compare with the pyramids?", slots: [
        SL("Skara Brae began about...", "3100 BC", [["1000 BC", "number-swap"], ["AD 3100", "time-direction"]], "Look at the strip."),
        SL("The Great Pyramid was built about...", "2560 BC", [["560 BC", "number-swap"], ["AD 2560", "time-direction"]], "About 4,500 years ago."),
        SL("3100 minus 2560 is...", "540", [["450", "calc-slip"], ["5,400", "calc-slip"]], "Subtract carefully."),
        SL("So the village is...", "older", [["younger", "time-direction"], ["the same age", "time-direction"]], "It began first.")] },
      { story: "Who came after the village ended?", slots: [
        SL("The village ended about...", "2500 BC", [["500 BC", "number-swap"], ["AD 2500", "time-direction"]], "Village life seems to have ended around 2500 BC."),
        SL("The Indus civilisation flourished from...", "2,500 BC", [["250 BC", "number-swap"], ["AD 1,500", "time-direction"]], "UNESCO gives 2,500 to 1,500 BC."),
        SL("The Ziggurat of Ur was built about...", "2100 BC", [["1000 BC", "number-swap"], ["AD 2100", "time-direction"]], "Ur-Nammu."),
        SL("2500 minus 2100 is...", "400", [["40", "calc-slip"], ["4,000", "calc-slip"]], "Four hundred years.")] }
    ] } },
    quiz: [
      Q("Which began first, Skara Brae or the Great Pyramid?", "Skara Brae", [["The Great Pyramid", "time-direction"], ["They began together", "time-direction"]], "The village began about 540 years earlier.", "VS-SKARA"),
      Q("What is 3100 minus 2560?", "540", [["450", "calc-slip"], ["5,400", "calc-slip"]], "3100 minus 2560 is 540.", "WHE-GIZA"),
      Q("When did the Indus civilisation flourish?", "Between 2,500 and 1,500 BC", [["Between 250 and 150 BC", "number-swap"], ["Between AD 2,500 and 1,500", "time-direction"]], "UNESCO gives those dates.", "UNESCO-138"),
      Q("About when was the Ziggurat of Ur built?", "About 2100 BC", [["About 100 BC", "number-swap"], ["About AD 2100", "time-direction"]], "Around 2100 BC.", "MET-UR"),
      Q("What is 2500 minus 2100?", "400", [["40", "calc-slip"], ["4,000", "calc-slip"]], "Four hundred years.", "MET-UR"),
      Q("When did Skara Brae seem to end?", "Around 2500 BC", [["Around 500 BC", "number-swap"], ["Around AD 2500", "time-direction"]], "Village life seems to have ended around 2500 BC.", "HES-HIST", true)
    ] });

  SK.levels.push({
    n: 7, think: "calculate", skill: "village-sums",
    lesson: [
      { say: "Let us do the sums. The village was used from about 3100 BC to 2500 BC. 3100 minus 2500 is 600 years.", svg: tpBars("Years of the village", [["Skara Brae", 600, "#17856b"]], 700, " years"), predict: P("How many years is 3100 BC to 2500 BC?", ["600", "500", "6,000"], 0, "3100 minus 2500 is 600."), fact: "The village was used for about 600 years, from roughly 3100 BC to 2500 BC.", words: [["calculate", "to work out with numbers"]] },
      { say: "600 years is a long time. Count back from 2026: 2026 minus 600 is 1426. The village lasted as long as from 1426 until now.", svg: tpStrip("Years AD", 1400, 2040, [["The same length as the village", 1426, 2026, "#17856b"]], [["1426", 1426], ["2026", 2026]]), predict: P("What is 2026 minus 600?", ["1426", "1626", "2626"], 0, "2026 minus 600 is 1426."), fact: "A history of about 600 years is as long as the time from 1426 to now.", words: [["century", "a hundred years"]] },
      { say: "About ten houses, each about 40 square metres. 10 times 40 is 400 square metres of floor space.", svg: tpBars("Floor space (square metres)", [["One house", 40, "#2f5fd0"], ["Ten houses", 400, "#17856b"]], 450, ""), predict: P("What is 10 times 40?", ["400", "140", "4,000"], 0, "10 times 40 is 400."), fact: "Each house had floor space of roughly 40 square metres, and there were about 10 houses.", words: [["floor space", "the area of a floor"]] },
      { say: "Probably no more than 100 people lived there at once. 100 shared between 10 houses is at most 10 people a house.", svg: tpPeople("At most 10 in a house", "People", 3, null), predict: P("What is 100 divided by 10?", ["10", "100", "1"], 0, "100 divided by 10 is 10."), fact: "There were probably no more than 100 inhabitants at any one time.", words: [["at most", "no more than"]] },
      { say: "Diggers have found the remains of 28 buildings, but only 10 can be seen today. 28 minus 10 is 18 still hidden or lost.", svg: tpBars("Structures", [["Found", 28, "#2f5fd0"], ["Visible today", 10, "#17856b"]], 30, ""), fact: "The remains of 28 structures have been found, 10 of them visible today.", words: [["structure", "something built"]] }
    ],
    do: { engine: "predict", cfg: { title: "Village sums", beats: [
      { say: "The village lasted from 3100 BC to 2500 BC.", svg: tpBars("Years", [["Start", 3100, "#8a8f98"]], 3500, ""), reveal: tpBars("Years of use", [["Used for", 600, "#17856b"]], 700, " years"), predict: P("How long was the village used?", ["About 600 years", "About 60 years", "About 6,000 years"], 0, "3100 minus 2500 is 600.") },
      { say: "Ten houses of 40 square metres each.", svg: tpBars("One house", [["One house", 40, "#2f5fd0"]], 450, ""), reveal: tpBars("Ten houses", [["Ten houses", 400, "#17856b"]], 450, ""), predict: P("What is the total floor space?", ["400 square metres", "140 square metres", "50 square metres"], 0, "10 times 40 is 400.") },
      { say: "28 structures found, 10 visible.", svg: tpBars("Found", [["Found", 28, "#2f5fd0"]], 30, ""), reveal: tpBars("Not visible", [["Not visible", 18, "#c8761f"]], 30, ""), predict: P("How many are not visible?", ["18", "38", "10"], 0, "28 minus 10 is 18.") }
    ] } },
    quiz: [
      Q("How many years from 3100 BC to 2500 BC?", "600", [["500", "calc-slip"], ["6,000", "calc-slip"]], "3100 minus 2500 is 600.", "LIVESCI-SKARA"),
      Q("What is 2026 minus 600?", "1426", [["1626", "calc-slip"], ["2626", "calc-slip"]], "2026 minus 600 is 1426.", "LIVESCI-SKARA"),
      Q("About how many houses were there?", "About 10", [["About 100", "number-swap"], ["About 1", "number-swap"]], "About 10 houses.", "LIVESCI-SKARA"),
      Q("What is 10 houses times 40 square metres?", "400 square metres", [["140 square metres", "calc-slip"], ["4,000 square metres", "calc-slip"]], "10 times 40 is 400.", "HES-HIST"),
      Q("How many people lived there at most?", "Probably no more than 100", [["Probably about 10,000", "number-swap"], ["Probably just 2", "number-swap"]], "No more than 100.", "LIVESCI-SKARA"),
      Q("How many structures have been found?", "28", [["8", "number-swap"], ["280", "number-swap"]], "Remains of 28 structures.", "HES-BLOG", true)
    ] });

  SK.levels.push({
    n: 8, think: "interpret", skill: "food-clues",
    lesson: [
      { say: "What did people eat? Bones and seeds give clues. Villagers ate meat, berries and grains.", svg: tpCards("Food clues", [["Meat", "Bones"], ["Berries", "Seeds"], ["Grains", "Barley"]]), fact: "Villagers ate meat, berries and grains.", words: [["clue", "a small fact that helps you work something out"]] },
      { say: "Animal bones suggest they kept cattle, pigs and sheep.", svg: tpCards("Kept animals", [["Cattle", "Bones"], ["Pigs", "Bones"], ["Sheep", "Bones"]]), predict: P("Which animals did they farm?", ["Cattle, pigs and sheep", "Camels and zebras", "Only whales"], 0, "Bones suggest cattle, pigs and sheep."), fact: "Bones suggest they farmed cattle, pigs and sheep.", words: [["farm", "to grow crops or keep animals"]] },
      { say: "They also hunted and fished to add to their food.", svg: tpChain(["Hunt", "Fish", "Add to the farm food"]), fact: "They hunted and fished to supplement their diet.", words: [["supplement", "to add to"]] },
      { say: "Plant remains were found: crab apples, barley and hazelnuts.", svg: tpCards("Plants found", [["Crab apples", "Fruit"], ["Barley", "Grain"], ["Hazelnuts", "Nuts"]]), predict: P("Which of these was found?", ["Barley", "Potatoes", "Bananas"], 0, "Remains of crab apples, barley and hazelnuts were found."), fact: "Remains of crab apples, barley and hazelnuts were found.", words: [["barley", "a grain used for food"]] },
      { say: "Small watertight tanks in the floor may have been for fish bait. Clues, not certainties.", svg: skHouseSVG("Possible bait tanks", 4), fact: "Watertight boxes set into the floors may have stored fishing bait.", words: [["bait", "food used to catch fish"]] }
    ],
    do: { engine: "sort", cfg: { title: "Plant or animal clue?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Barley and hazelnuts grew. Cattle, pigs and sheep were kept.",
      bins: [{ id: "plant", label: "Plant clues" }, { id: "animal", label: "Animal clues" }],
      items: [{ id: "barley", label: "Barley", icon: "wheat", bin: "plant" }, { id: "nuts", label: "Hazelnuts", icon: "seedling", bin: "plant" }, { id: "apples", label: "Crab apples", icon: "seedling", bin: "plant" }, { id: "cattle", label: "Cattle bones", icon: "bone", bin: "animal" }, { id: "pigs", label: "Pig bones", icon: "bone", bin: "animal" }, { id: "sheep", label: "Sheep bones", icon: "bone", bin: "animal" }] } },
    quiz: [
      Q("Which grain was found?", "Barley", [["Rice", "material-guess"], ["Maize", "material-guess"]], "Barley was found.", "HES-BLOG"),
      Q("Which nuts were found?", "Hazelnuts", [["Coconuts", "material-guess"], ["Peanuts", "material-guess"]], "Hazelnuts.", "HES-BLOG"),
      Q("Which animals did bones suggest they farmed?", "Cattle, pigs and sheep", [["Camels and elephants", "material-guess"], ["Only chickens", "material-guess"]], "Cattle, pigs and sheep.", "HES-BLOG"),
      Q("How else did they add to their food?", "Hunting and fishing", [["Shopping at a market", "time-direction"], ["Importing by plane", "time-direction"]], "They hunted and fished.", "HES-BLOG"),
      Q("What might the floor tanks have held?", "Fish bait", [["Hot soup", "use-guess"], ["Gold", "use-guess"]], "Possibly bait.", "HES-HIST"),
      Q("What do bones and seeds give archaeologists?", "Clues about food", [["Photos of people", "time-direction"], ["Written recipes", "time-direction"]], "Clues about what people ate.", "HES-BLOG", true)
    ] });

  SK.levels.push({
    n: 9, think: "distinguish", skill: "fact-or-idea",
    lesson: [
      { say: "Some things about Skara Brae are known facts. Some are only ideas. Let us tell them apart.", svg: tpCards("Fact or idea?", [["Fact", "Evidence found"], ["Idea", "A suggestion"]]), fact: "Some things at Skara Brae are known and some are only suggested.", words: [["idea", "something we think but cannot prove"]] },
      { say: "Fact: the houses are made of stone and the furniture too. We can see it.", svg: skHouseSVG("A fact you can see", 3), fact: "Every piece of furniture in the homes was made of stone.", words: [["fact", "something known to be true"]] },
      { say: "Idea: the roof was whalebone or thatch. Nobody knows. Roof materials are unknown.", svg: tpCards("Roof ideas", [["Thatch", "Idea"], ["Stone", "Idea"], ["Whalebone", "Idea"]]), predict: P("Is the roof material a fact or an idea?", ["An idea, we are not sure", "A known fact", "A joke"], 0, "Roof materials are unknown."), fact: "Roof materials are unknown. Several ideas have been suggested.", words: [["unknown", "not known"]] },
      { say: "Some writers say the villagers were astronomers. But there is no evidence for that. The evidence suggests farmers.", svg: tpCards("No evidence", [["Astronomers?", "No evidence"], ["Farmers", "Evidence"]]), predict: P("Is there evidence the villagers were astronomers?", ["No", "Yes, a lot", "It is on a stone sign"], 0, "There is no evidence at the site to support that claim."), fact: "There is no evidence that Skara Brae was a community of astronomers; it was a pastoral, agricultural village.", words: [["astronomer", "a person who studies stars"]] },
      { say: "Why did people leave? A huge sandstorm is one old idea. Newer research suggests a slow change over 20 to 30 years.", svg: tpChain(["Old idea: one big sandstorm", "New idea: slow change", "20 to 30 years"]), fact: "Recent research suggests a gradual abandonment over 20 to 30 years.", words: [["gradual", "happening slowly"]] }
    ],
    do: { engine: "claim", cfg: { title: "Fact or idea? Check the claim", questions: [
      CL("Sam says: The villagers were astronomers who studied the stars.", "Is Sam right?", "There is no evidence for this", [["Yes, the stones prove it", "false-certainty"], ["Yes, it is on a map", "false-certainty"]], "The evidence suggests a farming village.", "WHE-SKARA"),
      CL("Priya says: We know exactly what the roofs were made of.", "Is Priya right?", "No, roof materials are unknown", [["Yes, they were all glass", "false-certainty"], ["Yes, all were metal", "false-certainty"]], "Only ideas exist.", "HES-BLOG"),
      CL("Leo says: One sandstorm buried the village in a single night, and that is certain.", "Is Leo right?", "No, the reason is unknown and may have been gradual", [["Yes, it is certain", "overclaim"], ["Yes, the dates prove it", "overclaim"]], "The reason for leaving is unknown.", "HES-HIST")
    ] } },
    quiz: [
      Q("Is it known what the roofs were made of?", "No", [["Yes, glass", "false-certainty"], ["Yes, metal", "false-certainty"]], "Roof materials are unknown.", "HES-BLOG"),
      Q("Is there evidence the villagers were astronomers?", "No", [["Yes, a lot", "false-certainty"], ["Yes, in books written then", "false-certainty"]], "There is no such evidence.", "WHE-SKARA"),
      Q("What do the finds suggest the villagers were?", "Farmers, hunters and fishermen", [["Astronauts", "time-direction"], ["Pirates", "time-direction"]], "They lived by farming, hunting and fishing.", "HES-HIST"),
      Q("What did recent research suggest about leaving?", "A gradual change over 20 to 30 years", [["One night in a storm", "overclaim"], ["A week", "overclaim"]], "A gradual process.", "HES-BLOG"),
      Q("What is a fact?", "Something known to be true", [["Something nobody can check", "word-guess"], ["A guess", "word-guess"]], "Facts are known.", "HES-BLOG"),
      Q("What are the roofs, a fact or an idea?", "An idea", [["A fact", "word-guess"], ["A secret", "word-guess"]], "Only ideas exist.", "HES-BLOG", true)
    ] });

  SK.levels.push({
    n: 10, think: "imagine", skill: "a-day-in-the-village",
    lesson: [
      { say: "Imagine a morning in Skara Brae, with care. Some of this we know, and some we guess.", svg: tpPeople("A morning in the village", "People", 3, null), fact: "Skara Brae gives rich evidence of how remote ancestors lived.", words: [["imagine", "to picture in your mind"]] },
      { say: "The fire in the middle gives warmth. People wake in stone beds softened with furs, straw or dry seaweed.", svg: skHouseSVG("Wake by the hearth", 2), predict: P("What might make a stone bed softer?", ["Furs, straw or dry seaweed", "A foam mattress", "An electric blanket"], 0, "Stone beds would have been softened with those materials."), fact: "Stone beds would have been softened with furs, straw or dry seaweed.", words: [["fur", "animal hair on skin"]] },
      { say: "Out in the fields, people work with heavy stone mattocks and shovels.", svg: tpPeople("Field work", "People", 2, null), fact: "Stone tools included heavy mattocks and shovels, and finer pins and needles.", words: [["mattock", "a heavy tool for digging"]] },
      { say: "Indoors, pins and needles mend things. A larger building with a special hearth may have been a workshop.", svg: tpCards("Making things", [["Pins", "Fine tools"], ["Needles", "Mending"], ["Workshop", "Maybe"]]), predict: P("What might the larger building have been?", ["A workshop, perhaps", "A railway station", "An airport"], 0, "It may have been a workshop."), fact: "A larger building with a special hearth and no box-beds may have been a workshop.", words: [["workshop", "a place for making things"]] },
      { say: "In the evening there are games. Dice-like objects, beads and pins have been found.", svg: tpCards("Evening finds", [["Dice", "Games"], ["Beads", "Necklaces"], ["Pins", "Jewellery"]]), fact: "Finds include gaming dice, beads, pendants and pins.", words: [["pendant", "an ornament that hangs on a chain"]] }
    ],
    do: { engine: "explain", cfg: { title: "A day in the village", hint: "Remember which things are known and which are guesses.", cases: [
      { story: "What might a day at Skara Brae have been like?", slots: [
        SL("People slept in stone...", "box-beds", [["bunk-beds made of wood", "material-guess"], ["hammocks", "material-guess"]], "Beds were built of stone."),
        SL("The beds could be softened with...", "furs, straw or dry seaweed", [["foam", "time-direction"], ["metal springs", "time-direction"]], "Soft materials."),
        SL("Fieldwork used stone...", "mattocks and shovels", [["tractors", "time-direction"], ["spades of steel", "time-direction"]], "Heavy stone tools."),
        SL("A larger building may have been a...", "workshop", [["school", "use-guess"], ["castle", "use-guess"]], "Perhaps a workshop.")] },
      { story: "What did the evenings hold?", slots: [
        SL("Dice-like objects suggest...", "games", [["lessons", "use-guess"], ["weapons", "use-guess"]], "Gaming dice were found."),
        SL("Beads, pendants and pins were...", "jewellery", [["tools for building", "use-guess"], ["food", "use-guess"]], "Ornaments."),
        SL("Open areas with drains were likely...", "toilets", [["kitchens", "use-guess"], ["bedrooms", "use-guess"]], "Likely used as toilets."),
        SL("We know much but not...", "everything", [["nothing", "overclaim"], ["only the roofs", "overclaim"]], "Some things stay unknown.")] }
    ] } },
    quiz: [
      Q("What did stone tools like mattocks do?", "Dig", [["Cook", "use-guess"], ["Write", "use-guess"]], "They were heavy tools for digging.", "LIVESCI-SKARA"),
      Q("What were pins and needles used for, perhaps?", "Mending and making", [["Hunting whales", "use-guess"], ["Building roofs of stone", "use-guess"]], "Finer tools.", "LIVESCI-SKARA"),
      Q("What might the larger building have been?", "A workshop", [["A castle", "use-guess"], ["A church", "use-guess"]], "It may have been a workshop.", "HES-HIST"),
      Q("What do dice-like objects suggest?", "Games", [["Weapons", "use-guess"], ["Tools for farming", "use-guess"]], "Gaming dice were found.", "HES-HIST"),
      Q("What were open areas with drains likely used as?", "Toilets", [["Kitchens", "use-guess"], ["Sleeping areas", "use-guess"]], "Likely toilets.", "LIVESCI-SKARA"),
      Q("What might have made the stone beds comfortable?", "Furs, straw or seaweed", [["Cotton wool", "material-guess"], ["Foam", "material-guess"]], "Furs, straw or dry seaweed.", "LIVESCI-SKARA", true)
    ] });

  SK.levels.push({
    n: 11, think: "connect", skill: "heart-of-orkney",
    lesson: [
      { say: "Skara Brae was not alone. It is one of four sites that make up the Heart of Neolithic Orkney.", svg: tpCards("Four sites", [["Skara Brae", "Village"], ["Maeshowe", "Cairn"], ["Stenness", "Stones"], ["Brodgar", "Ring"]]), fact: "Skara Brae is part of the Heart of Neolithic Orkney, with Maeshowe, the Stones of Stenness and the Ring of Brodgar.", words: [["cairn", "a mound of stones"]] },
      { say: "About 5,000 years ago the prehistoric people of Orkney began building monuments out of stone.", svg: tpStrip("Years BC", -3400, -2000, [["Village life", -3100, -2500, "#17856b"], ["Stone monuments", -3000, -2400, "#8a4a9e"]], [["3100", -3100], ["2500", -2500]]), predict: P("What did people in Orkney build out of stone?", ["Extraordinary monuments", "Aeroplanes", "Pyramids of glass"], 0, "They began building extraordinary monuments out of stone."), fact: "Some 5,000 years ago the prehistoric people of the Orkney Islands began building extraordinary monuments out of stone.", words: [["monument", "a large structure built to last"]] },
      { say: "Maeshowe, the Ring of Brodgar and the Stones of Stenness appeared as village life ended.", svg: tpChain(["Village life", "Monuments rise", "Village life ends"]), fact: "Maeshowe, the Ring of Brodgar and the Stones of Stenness appeared on mainland Orkney as village life at Skara Brae ended.", words: [["ring", "a circle of stones"]] },
      { say: "Other settlements of a similar period are being dug at Links of Noltland and the Ness of Brodgar.", svg: tpPlaces("Other digs nearby", [["Skara Brae", 120, 110, "l", "#c8432f"], ["Ness of Brodgar", 210, 82, "r", "#c9a06a"], ["Links of Noltland", 250, 104, "r", "#c9a06a"]], skMapOptsSK()), predict: P("Are there other Neolithic settlements being dug in Orkney?", ["Yes, such as Ness of Brodgar", "No, only Skara Brae", "Only in space"], 0, "Excavations at Links of Noltland and Ness of Brodgar are revealing settlements of a similar period."), fact: "Excavations at Links of Noltland (Westray) and Ness of Brodgar are revealing settlements of a similar period.", words: [["settlement", "a place where people live"]] },
      { say: "In 1999 UNESCO added the Heart of Neolithic Orkney to its World Heritage list.", svg: tpStrip("Years AD", 1840, 2040, [["Storm", 1850, 1851, "#c8432f"], ["World Heritage", 1999, 2000, "#17856b"]], [["1850", 1850], ["1999", 1999]]), predict: P("In which year did it become a World Heritage Site?", ["1999", "1799", "2099"], 0, "It was added in 1999."), fact: "Skara Brae became part of the UNESCO World Heritage Site in 1999.", words: [["heritage", "things handed down from the past"]] }
    ],
    do: { engine: "predict", cfg: { title: "Around Skara Brae", beats: [
      { say: "A visitor sees a ring of tall stones.", svg: tpCards("Orkney", [["?", "Ring"]]), reveal: tpCards("Ring of Brodgar", [["Brodgar", "Ring of stones"]]), predict: P("Which site is the ring of stones?", ["The Ring of Brodgar", "Skara Brae", "Maeshowe"], 0, "The Ring of Brodgar.") },
      { say: "Which site is a village of stone houses?", svg: tpCards("Orkney", [["?", "Village"]]), reveal: tpCards("Skara Brae", [["Skara Brae", "Village"]]), predict: P("Which site is the village?", ["Skara Brae", "Maeshowe", "Stenness"], 0, "Skara Brae is the village.") },
      { say: "When did the Heart of Neolithic Orkney become a World Heritage Site?", svg: tpCards("When?", [["?", "Year"]]), reveal: tpCards("1999", [["1999", "UNESCO"]]), predict: P("Which year?", ["1999", "1950", "2020"], 0, "It was added in 1999.") }
    ] } },
    quiz: [
      Q("Which sites make up the Heart of Neolithic Orkney?", "Skara Brae, Maeshowe, the Stones of Stenness and the Ring of Brodgar", [["Stonehenge and Avebury", "place-swap"], ["Giza and Luxor", "place-swap"]], "Those four sites.", "HES-BLOG"),
      Q("When did it join the World Heritage list?", "1999", [["1799", "number-swap"], ["2099", "number-swap"]], "1999.", "HES-HIST"),
      Q("What did people begin building in stone 5,000 years ago?", "Extraordinary monuments", [["Skyscrapers", "time-direction"], ["Motorways", "time-direction"]], "Monuments.", "HES-HNO"),
      Q("When did Maeshowe and the Ring of Brodgar appear?", "As village life was ending", [["Before anyone lived on Orkney", "time-direction"], ["After 1850", "time-direction"]], "As village life ended.", "HES-HIST"),
      Q("Where else are settlements of a similar age being dug?", "Ness of Brodgar and Links of Noltland", [["Giza and Luxor", "place-swap"], ["London and Paris", "place-swap"]], "Those Orkney sites.", "HES-HIST"),
      Q("Which people built the monuments?", "Prehistoric people of Orkney", [["Romans", "time-direction"], ["Vikings", "time-direction"]], "Orkney Neolithic people.", "HES-HNO", true)
    ] });

  SK.levels.push({
    n: 12, think: "synthesise", skill: "what-we-know",
    lesson: [
      { say: "Now sort what we know from what we do not know. A good historian says both.", svg: tpCards("Know or not?", [["We know", "Evidence"], ["We do not", "Gaps"]]), fact: "Skara Brae gives rich evidence, but some questions stay open.", words: [["historian", "a person who studies the past"]] },
      { say: "We know the houses had one room, a hearth, two box-beds and a dresser.", svg: skHouseSVG("Known: a house", 3), fact: "Each house had a hearth, two box-beds and a dresser in a single room.", words: [["known", "found out and checked"]] },
      { say: "We know the dates: roughly 3100 BC to 2500 BC, from radiocarbon dating.", svg: tpStrip("Years BC", -3300, -2300, [["Skara Brae", -3100, -2500, "#17856b"]], [["3100", -3100], ["2500", -2500]]), fact: "Radiocarbon dates from the 1970s confirmed the village as Neolithic.", words: [["dating", "finding out how old something is"]] },
      { say: "We do not know the roofs, the exact reason the village was left, or what the people called it.", svg: tpCards("Gaps", [["Roofs", "Unknown"], ["Why leave", "Unclear"], ["Its name", "Unknown"]]), predict: P("Do we know what the villagers called their village?", ["No", "Yes, Skara Brae", "Yes, Orkney Town"], 0, "The name by which the original inhabitants knew the site is unknown."), fact: "The name by which the original inhabitants knew the site is unknown.", words: [["gap", "a missing piece"]] },
      { say: "Carved stone objects may have been for rituals or to show power. That is an idea, not a fact.", svg: tpCards("Carved stones", [["Fact", "Found"], ["Idea", "Rituals?"]]), fact: "Richly carved stone objects were found, perhaps used in rituals.", words: [["ritual", "a special ceremony"]] }
    ],
    do: { engine: "sort", cfg: { title: "What do we know?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Evidence gives knowledge. Gaps stay unknown.",
      bins: [{ id: "know", label: "We know" }, { id: "unknown", label: "We do not know" }],
      items: [{ id: "one", label: "Each house had one room", icon: "home", bin: "know" }, { id: "stone", label: "Furniture was stone", icon: "block", bin: "know" }, { id: "dates", label: "It dates to about 3100 to 2500 BC", icon: "ruler", bin: "know" }, { id: "roof", label: "What the roofs were made of", icon: "hall", bin: "unknown" }, { id: "name", label: "What villagers called it", icon: "paper", bin: "unknown" }, { id: "why", label: "Exactly why people left", icon: "waves", bin: "unknown" }] } },
    quiz: [
      Q("Do we know the roofs?", "No, they are unknown", [["Yes, glass", "false-certainty"], ["Yes, metal", "false-certainty"]], "Unknown.", "HES-BLOG"),
      Q("Do we know the villagers' name for the village?", "No", [["Yes, Skara Brae", "overclaim"], ["Yes, Orkney Town", "overclaim"]], "The name is unknown.", "WHE-SKARA"),
      Q("What do we know about each house?", "It had a hearth, two beds and a dresser", [["It had three storeys", "number-swap"], ["It had a glass window", "number-swap"]], "Known from the remains.", "HES-HIST"),
      Q("Which years did the village roughly cover?", "About 3100 to 2500 BC", [["About 100 to 500 BC", "number-swap"], ["About AD 3100 to 2500", "time-direction"]], "Those are the dates.", "WHE-SKARA"),
      Q("What might the carved stone objects have been for?", "Rituals, perhaps", [["Cooking", "use-guess"], ["Farming", "use-guess"]], "Possibly rituals.", "HES-HIST"),
      Q("How long was Skara Brae used?", "About 600 years", [["About 60 years", "number-swap"], ["About 6,000 years", "number-swap"]], "About 600 years.", "LIVESCI-SKARA", true)
    ] });

  function skMapOptsSK() { return { sky: "#e4eef4", land: "#a9cf86", sea: "M0 132Q120 122 220 134T400 130V164Q300 174 200 162T0 166Z" }; }
})();
