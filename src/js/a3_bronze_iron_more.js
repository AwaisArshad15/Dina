// Bronze and Iron Age Britain, levels 6 to 12.

(function () {
  const BI = TOPICS.filter(function (t) { return t.id === "his-bronze-iron"; })[0];
  const bnMap2 = { sky: "#e4eef4", land: "#a9cf86", sea: "M0 150Q120 140 220 152T400 148V210H0Z" };

  BI.levels.push({
    n: 6, think: "compare", skill: "bronze-or-iron",
    lesson: [
      { say: "Bronze is copper mixed with tin. About 2200 BC bronze was being worked in Britain. Before that, metal was copper.", svg: tpChain(["About 2300 BC: copper arrives", "About 2200 BC: bronze worked", "800 BC: iron begins"]), fact: "About 2300 BC the first metal arrived in Britain, at first copper. By about 2200 BC bronze was being worked.", words: [["alloy", "a metal made by mixing metals"]] },
      { say: "Iron came later. Iron working came from southern Europe. Iron was stronger and more plentiful than bronze.", svg: tpCards("Two metals", [["Bronze", "Copper and tin"], ["Iron", "Stronger, more plentiful"]]), predict: P("Which metal was stronger and more plentiful?", ["Iron", "Bronze", "Gold"], 0, "Iron was stronger and more plentiful than bronze."), fact: "Iron was stronger and more plentiful than bronze, and iron working revolutionised agriculture.", words: [["plentiful", "there is a lot of it"]] },
      { say: "Count the years. 2300 minus 800 is 1,500 years of Bronze Age.", svg: tpBars("Years of each age", [["Bronze Age", 1500, "#c8761f"], ["Iron Age", 843, "#2f5fd0"]], 1600, " years"), predict: P("What is 2300 minus 800?", ["1,500", "1,000", "2,100"], 0, "2300 minus 800 is 1,500."), fact: "The Bronze Age ran 2300 to 800 BC. The Iron Age ran 800 BC to AD 43.", words: [["subtract", "to take one number from another"]] },
      { say: "The Iron Age: 800 BC to AD 43. That is 800 plus 43, which is 843 years, or about 800 years.", svg: tpStrip("Years", -2400, 100, [["Bronze Age", -2300, -800, "#c8761f"], ["Iron Age", -800, 43, "#2f5fd0"]], [["800 BC", -800]]), fact: "The Iron Age lasted about 800 years.", words: [["approximately", "close to"]] },
      { say: "Iron bit into the way of life. Better tools meant better farming. Britain's Iron Age people were not stuck in the past.", svg: tpChain(["Iron tools", "Better farming", "More food", "Bigger settlements"]), fact: "Iron began to be used for weapons and tools.", words: [["revolutionise", "to change something completely"]] }
    ],
    do: { engine: "explain", cfg: { title: "Bronze or iron?", hint: "Subtract the years and compare the metals.", cases: [
      { story: "How do bronze and iron compare?", slots: [
        SL("Bronze is copper mixed with...", "tin", [["gold", "material-guess"], ["wood", "material-guess"]], "An alloy of copper and tin."),
        SL("Iron was...", "stronger and more plentiful", [["weaker and rarer", "word-guess"], ["the same", "word-guess"]], "Iron beat bronze for many tools."),
        SL("The Bronze Age ran about...", "1,500 years", [["15 years", "calc-slip"], ["150,000 years", "calc-slip"]], "2300 minus 800."),
        SL("The Iron Age ran about...", "800 years", [["80 years", "calc-slip"], ["8,000 years", "calc-slip"]], "800 BC to AD 43.")] },
      { story: "When did each metal arrive?", slots: [
        SL("The first metal in Britain was...", "copper", [["iron", "time-direction"], ["steel", "time-direction"]], "Copper came first, about 2300 BC."),
        SL("Bronze was worked by about...", "2200 BC", [["220 BC", "number-swap"], ["AD 2200", "time-direction"]], "Around 2200 BC."),
        SL("Iron replaced bronze as the main metal from about...", "800 BC", [["8,000 BC", "number-swap"], ["AD 80", "time-direction"]], "The Iron Age began."),
        SL("Iron working came from...", "southern Europe", [["the Moon", "place-swap"], ["Australia", "place-swap"]], "It arrived from Europe.")] }
    ] } },
    quiz: [
      Q("What is bronze made from?", "Copper and tin", [["Iron and wood", "material-guess"], ["Gold and silver", "material-guess"]], "An alloy of copper and tin.", "EH-PREHIST"),
      Q("Which metal came first in Britain?", "Copper", [["Iron", "time-direction"], ["Steel", "time-direction"]], "Copper arrived about 2300 BC.", "EH-PREHIST"),
      Q("Which metal was stronger and more plentiful?", "Iron", [["Bronze", "time-direction"], ["Copper", "time-direction"]], "Iron.", "WARWICK-IRON"),
      Q("What is 2300 minus 800?", "1,500", [["1,000", "calc-slip"], ["2,100", "calc-slip"]], "1,500.", "EH-PREHIST"),
      Q("About how long did the Iron Age last?", "About 800 years", [["About 80 years", "calc-slip"], ["About 8,000 years", "calc-slip"]], "800 BC to AD 43.", "ASH-IRON"),
      Q("Where did iron working come from?", "Southern Europe", [["Australia", "place-swap"], ["Antarctica", "place-swap"]], "It arrived from southern Europe.", "WARWICK-IRON", true)
    ] });

  BI.levels.push({
    n: 7, think: "calculate", skill: "age-sums",
    lesson: [
      { say: "How long ago was Must Farm? It dates to 850 BC. Add the BC year to 2026: 850 plus 2026 is 2,876 years ago.", svg: tpBars("Years ago", [["Must Farm", 2876, "#c8761f"]], 3200, ""), predict: P("What is 2026 plus 850?", ["2,876", "1,176", "2,026"], 0, "2026 plus 850 is 2,876."), fact: "Must Farm dates to around 850 BC, so almost 3,000 years ago.", words: [["add", "to put numbers together"]] },
      { say: "Maiden Castle's big defences began about 2,400 years ago and went on for about 300 years. So they were finished about 2,100 years ago.", svg: tpBars("Years ago", [["Defences begin", 2400, "#2f5fd0"], ["Defences finished", 2100, "#17856b"]], 2600, ""), predict: P("What is 2,400 minus 300?", ["2,100", "2,700", "1,800"], 0, "2400 minus 300 is 2,100."), fact: "Work on the complex defences began about 2,400 years ago and continued for 300 years.", words: [["defences", "walls and ditches that protect a place"]] },
      { say: "The first hillfort enclosed about ten football pitches. It grew to three times that. Three times ten is thirty pitches.", svg: tpBars("Football pitches", [["Early fort", 10, "#c8761f"], ["Middle Iron Age", 30, "#2f5fd0"], ["Today the whole site", 50, "#17856b"]], 55, ""), predict: P("What is 3 times 10?", ["30", "13", "310"], 0, "Three times ten is thirty."), fact: "In the middle Iron Age the defences were extended westwards to enclose three times the original area.", words: [["enclose", "to surround"]] },
      { say: "Must Farm had 49 glass beads. All but one came from far away. 49 minus 1 is 48.", svg: tpBars("Beads", [["All beads", 49, "#8a4a9e"], ["From far away", 48, "#c8761f"]], 55, ""), predict: P("How many beads came from far away?", ["48", "1", "49"], 0, "All but one means 49 minus 1, which is 48."), fact: "Among the 49 glass beads, all but one were from distant places.", words: [["all but one", "everything except one"]] },
      { say: "Half of Must Farm was lost to a quarry. So the village may have been twice as large and held up to 60 people. Half of 60 is 30.", svg: tpBars("People", [["Found part", 30, "#2f5fd0"], ["Original village", 60, "#17856b"]], 65, ""), fact: "Half the site was lost to quarrying, so the original may have been twice as large and held up to 60 people.", words: [["quarry", "a place where stone or clay is dug"]] }
    ],
    do: { engine: "predict", cfg: { title: "Age sums", beats: [
      { say: "Must Farm was about 850 BC.", svg: tpBars("Years", [["BC date", 850, "#8a8f98"]], 3200, ""), reveal: tpBars("Years ago", [["Years ago", 2876, "#c8761f"]], 3200, ""), predict: P("About how many years ago?", ["2,876", "850", "1,176"], 0, "850 plus 2026 is 2,876.") },
      { say: "The fort was 10 pitches and grew to three times.", svg: tpBars("Pitches", [["Early fort", 10, "#c8761f"]], 55, ""), reveal: tpBars("Pitches", [["Early fort", 10, "#c8761f"], ["Extended", 30, "#2f5fd0"]], 55, ""), predict: P("How many pitches?", ["30", "13", "310"], 0, "3 times 10 is 30.") },
      { say: "49 beads, all but one from far away.", svg: tpBars("Beads", [["All", 49, "#8a4a9e"]], 55, ""), reveal: tpBars("Beads", [["All", 49, "#8a4a9e"], ["Far away", 48, "#c8761f"]], 55, ""), predict: P("How many from far away?", ["48", "49", "1"], 0, "All but one is 48.") }
    ] } },
    quiz: [
      Q("What is 850 plus 2026?", "2,876", [["1,176", "calc-slip"], ["2,026", "calc-slip"]], "2,876.", "CAM-MUSTFARM"),
      Q("What is 2,400 minus 300?", "2,100", [["2,700", "calc-slip"], ["1,800", "calc-slip"]], "2,100.", "EH-MAIDEN"),
      Q("How many football pitches did the extended fort enclose, at three times ten?", "30", [["13", "calc-slip"], ["310", "calc-slip"]], "3 times 10.", "EH-MAIDEN"),
      Q("How many of the 49 beads came from far away?", "48", [["49", "calc-slip"], ["1", "calc-slip"]], "All but one.", "CAM-MUSTFARM"),
      Q("How many people might the whole village have held?", "Up to 60", [["Up to 6", "number-swap"], ["Up to 6,000", "number-swap"]], "Up to 60.", "CAM-MUSTFARM"),
      Q("How long did Maiden Castle's defence work continue?", "About 300 years", [["About 30 years", "number-swap"], ["About 3,000 years", "number-swap"]], "About 300 years.", "EH-MAIDEN", true)
    ] });

  BI.levels.push({
    n: 8, think: "interpret", skill: "food-and-farming",
    lesson: [
      { say: "What did Bronze Age people eat? Wheat porridge mixed with animal fat.", svg: tpCards("Meals", [["Porridge", "Wheat and fat"], ["Venison", "Honey-glazed"], ["Boar", "Roasted"]]), fact: "Food included wheat-grain porridge mixed with animal fat and honey-glazed venison.", words: [["venison", "meat from a deer"]] },
      { say: "Boar forelegs were roasted. Pike and bream, fish from the river, were eaten too.", svg: tpCards("From wild places", [["Boar", "Roasted"], ["Pike", "River fish"], ["Bream", "River fish"]]), predict: P("Which fish did they eat?", ["Pike and bream", "Tuna and sharks", "Whales"], 0, "Pike and bream were eaten."), fact: "Boar forelegs were favoured for roasting, and pike and bream were eaten.", words: [["bream", "a flat freshwater fish"]] },
      { say: "In the Iron Age, communities were self-sufficient. They grew grain for porridge and bread and raised sheep, cattle and a few pigs.", svg: tpCards("Iron Age farm", [["Grain", "Porridge, bread"], ["Sheep", "Many"], ["Cattle", "Many"], ["Pigs", "A few"]]), predict: P("Which animals did Iron Age farms raise?", ["Sheep, cattle and a few pigs", "Only elephants", "Only chickens"], 0, "Sheep, cattle and a few pigs."), fact: "Iron Age communities grew grains for porridge and bread and raised sheep, cattle and a few pigs.", words: [["self-sufficient", "making all you need yourselves"]] },
      { say: "Iron tools helped farmers. Iron was stronger and more plentiful, and it revolutionised agriculture.", svg: tpChain(["Iron tools", "Easier farming", "More food"]), fact: "Iron working revolutionised many aspects of life, most importantly agriculture.", words: [["agriculture", "farming"]] },
      { say: "Small dogs lived at Must Farm. They ate scraps and may have helped flush out prey.", svg: tpCards("Dogs", [["Several small dogs", "Fed on scraps"]]), fact: "Several small dogs were kept, fed on scraps and possibly used to flush out prey.", words: [["scraps", "small pieces of leftover food"]] }
    ],
    do: { engine: "sort", cfg: { title: "Grain or meat and fish?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Plants grow in fields. Meat and fish come from animals.",
      bins: [{ id: "grain", label: "Grain" }, { id: "meat", label: "Meat and fish" }],
      items: [{ id: "wheat", label: "Wheat porridge", icon: "wheat", bin: "grain" }, { id: "bread", label: "Bread", icon: "wheat", bin: "grain" }, { id: "venison", label: "Venison", icon: "bone", bin: "meat" }, { id: "boar", label: "Roast boar", icon: "bone", bin: "meat" }, { id: "pike", label: "Pike", icon: "waves", bin: "meat" }] } },
    quiz: [
      Q("What was the porridge made from?", "Wheat grain with animal fat", [["Rice with milk", "material-guess"], ["Oats with sugar", "material-guess"]], "Wheat and fat.", "CAM-MUSTFARM"),
      Q("What meat was glazed with honey?", "Venison", [["Beef", "material-guess"], ["Chicken", "material-guess"]], "Honey-glazed venison.", "CAM-MUSTFARM"),
      Q("Which fish were eaten?", "Pike and bream", [["Cod and haddock", "material-guess"], ["Tuna", "material-guess"]], "Pike and bream.", "CAM-MUSTFARM"),
      Q("What did Iron Age farms raise?", "Sheep, cattle and a few pigs", [["Camels", "material-guess"], ["Elephants", "material-guess"]], "Sheep, cattle and a few pigs.", "ASH-IRON"),
      Q("What does self-sufficient mean?", "Making all you need yourselves", [["Buying everything", "word-guess"], ["Selling everything", "word-guess"]], "Communities were self-sufficient.", "ASH-IRON"),
      Q("What helped farming change in the Iron Age?", "Stronger iron tools", [["Tractors", "time-direction"], ["Fertiliser factories", "time-direction"]], "Iron revolutionised agriculture.", "WARWICK-IRON", true)
    ] });

  BI.levels.push({
    n: 9, think: "distinguish", skill: "war-or-not",
    lesson: [
      { say: "Maiden Castle is one of Europe's largest Iron Age hillforts. It covers an area bigger than 50 football pitches.", svg: bnFortSVG("Maiden Castle", 2), fact: "Maiden Castle covers an area bigger than 50 football pitches.", words: [["hillfort", "a fortified hilltop settlement"]] },
      { say: "In 1934 to 1937 Mortimer and Tessa Wheeler dug here. They examined 52 graves. A cluster of 34 skeletons came from the very end of the Iron Age.", svg: tpBars("Graves", [["Graves examined", 52, "#2f5fd0"], ["Skeletons at the end", 34, "#c8432f"]], 60, ""), predict: P("How many graves did the Wheelers examine?", ["52", "5", "520"], 0, "They examined 52 graves."), fact: "The Wheelers excavated in 1934 to 1937 and examined 52 graves, including 34 skeletons from the end of the Iron Age.", words: [["skeleton", "the bones of a body"]] },
      { say: "Wheeler thought the dead were killed when the Roman Second Legion attacked in AD 44. That was a famous story.", svg: tpChain(["Skeletons found", "Wheeler's idea", "A Roman attack in AD 44"]), fact: "Wheeler interpreted the skeletons as the result of an attack by the Roman Second Legion in AD 44.", words: [["interpret", "to explain what evidence means"]] },
      { say: "Later research questions this. Radiocarbon dating suggests many burials happened over several decades, or before the invasion in AD 43.", svg: tpChain(["New dates", "Burials over decades", "Not one Roman attack?"]), predict: P("What does the later evidence suggest?", ["Burials may be from before the Roman invasion", "It proves the Roman attack", "The skeletons are modern"], 0, "Radiocarbon dating suggests many burials may have occurred over several decades before AD 43."), fact: "Radiocarbon dating suggests many burials may have occurred over several decades before the Roman invasion of AD 43.", words: [["radiocarbon", "a way to date old remains"]] },
      { say: "A 2006 study found injuries on 75 in every 100 of the late Iron Age bodies. So there was violence. But who caused it is still debated.", svg: tpBars("Per cent with injuries", [["Late Iron Age bodies", 75, "#c8761f"], ["The war cemetery", 88, "#c8432f"]], 100, "%"), fact: "A 2006 analysis found trauma in 75 per cent of late Iron Age bodies on site and 88 per cent of those in the war cemetery.", words: [["debate", "to discuss different views"]] }
    ],
    do: { engine: "claim", cfg: { title: "Fact or idea? Check the claim", questions: [
      CL("Noor says: Maiden Castle was attacked by Romans in AD 44, and this is certain.", "Is Noor right?", "No, Wheeler thought so but later research questions it", [["Yes, it is certain", "overclaim"], ["Yes, the dates prove it", "overclaim"]], "Later research questions Wheeler's idea.", "EH-MAIDEN"),
      CL("Finn says: The bodies at the end of the Iron Age showed injuries.", "Is Finn right?", "Yes, a 2006 study found trauma in 75 per cent", [["No, none had injuries", "false-certainty"], ["No, only 1 in 100 had injuries", "number-swap"]], "75 per cent had trauma.", "EH-MAIDEN"),
      CL("Ava says: The fort was still packed with people when the Romans came.", "Is Ava right?", "No, it was virtually deserted by then", [["Yes, thousands lived there", "overclaim"], ["Yes, it was brand new", "overclaim"]], "The hillfort was virtually deserted.", "EH-MAIDEN")
    ] } },
    quiz: [
      Q("How big was Maiden Castle?", "More than 50 football pitches", [["About 5 football pitches", "number-swap"], ["About 500 football pitches", "number-swap"]], "Bigger than 50 pitches.", "EH-MAIDEN"),
      Q("Who excavated Maiden Castle in 1934 to 1937?", "Mortimer and Tessa Wheeler", [["Gordon Childe", "person-swap"], ["Mary Anning", "person-swap"]], "The Wheelers.", "EH-MAIDEN"),
      Q("How many graves did they examine?", "52", [["5", "number-swap"], ["520", "number-swap"]], "52 graves.", "EH-MAIDEN"),
      Q("What did Wheeler think the skeletons showed?", "A Roman attack in AD 44", [["A flood in AD 4", "number-swap"], ["A fire at Must Farm", "place-swap"]], "That was his idea.", "EH-MAIDEN"),
      Q("What does radiocarbon dating suggest?", "Burials over several decades", [["Everything happened in one day", "overclaim"], ["Nothing can be dated", "overclaim"]], "Over several decades.", "EH-MAIDEN"),
      Q("What share of late Iron Age bodies showed trauma in the 2006 study?", "75 per cent", [["7.5 per cent", "number-swap"], ["750 per cent", "number-swap"]], "75 per cent.", "EH-MAIDEN", true)
    ] });

  BI.levels.push({
    n: 10, think: "imagine", skill: "a-day-in-the-fens",
    lesson: [
      { say: "Imagine a morning at Must Farm. The tide of the slow river laps below the floor.", svg: bnStiltSVG("A morning at Must Farm", 1), fact: "The village was built over a shallow, slow-moving river.", words: [["imagine", "to picture in your mind"]] },
      { say: "Inside, people spin fibre into thread. Spinning took place in three roundhouses and weaving in one.", svg: tpPeople("Spinning and weaving", "Textile work", 3, null), predict: P("What cloth did they make?", ["Fine linen from flax", "Plastic sheets", "Nylon"], 0, "Textiles of fine flax linen."), fact: "Textiles were fine flax linen. Spinning took place in three roundhouses, and weaving in Structure One.", words: [["spin", "to twist fibres into thread"]] },
      { say: "Pots sit nested inside each other. Metal tools hang ready: sickles, axes, gouges and razors.", svg: tpCards("Things at hand", [["Pots", "Nested"], ["Axes", "Metal"], ["Razors", "Metal"]]), fact: "Finds included nested pots and metal tools such as sickles, axes, gouges and razors.", words: [["sickle", "a curved blade for cutting grain"]] },
      { say: "Spears over three metres long and swords lean ready. People may have needed to defend themselves.", svg: tpCards("Weapons", [["Spears", "Over 3 m"], ["Swords", "Found"]]), predict: P("How long were the spear shafts?", ["Over three metres", "About 30 cm", "Exactly 1 m"], 0, "Spears with shafts over 3 m long."), fact: "Spears with shafts over 3 m long, plus swords, were found.", words: [["shaft", "the long handle of a spear"]] },
      { say: "Then smoke. The fire spreads. People escape with no deaths found, and the village falls into the river.", svg: bnStiltSVG("The fire", 2), fact: "No human deaths were found at Must Farm.", words: [["escape", "to get away"]] }
    ],
    do: { engine: "explain", cfg: { title: "A day at Must Farm", hint: "Use what archaeologists found.", cases: [
      { story: "What might a morning at Must Farm have been like?", slots: [
        SL("Houses stood on...", "stilts over a slow river", [["a mountain top", "place-swap"], ["the sea cliffs", "place-swap"]], "Over a shallow river."),
        SL("People made cloth from...", "flax", [["cotton", "material-guess"], ["nylon", "material-guess"]], "Fine flax linen."),
        SL("Spinning took place in...", "three roundhouses", [["no roundhouses", "number-swap"], ["thirty roundhouses", "number-swap"]], "Three."),
        SL("Weaving took place in...", "Structure One", [["every house", "overclaim"], ["the river", "overclaim"]], "Structure One.")] },
      { story: "What did people have to hand?", slots: [
        SL("Pots were...", "nested", [["glass", "material-guess"], ["tiny", "word-guess"]], "Nested pots."),
        SL("Metal tools included...", "sickles and razors", [["laptops", "time-direction"], ["cameras", "time-direction"]], "Metal tools."),
        SL("Spear shafts were over...", "3 metres long", [["30 centimetres", "number-swap"], ["30 metres", "number-swap"]], "Over 3 m."),
        SL("The fire left...", "no human deaths found", [["hundreds of bodies", "number-swap"], ["only bones", "number-swap"]], "No deaths found.")] }
    ] } },
    quiz: [
      Q("What was spun and woven?", "Flax into linen", [["Plastic into rope", "material-guess"], ["Nylon into cloth", "material-guess"]], "Flax.", "CAM-MUSTFARM"),
      Q("Where did weaving take place?", "Structure One", [["The river", "place-swap"], ["The fence", "place-swap"]], "Structure One.", "CAM-MUSTFARM"),
      Q("How many roundhouses had spinning?", "Three", [["None", "number-swap"], ["Thirty", "number-swap"]], "Three.", "CAM-MUSTFARM"),
      Q("What is a sickle used for?", "Cutting grain", [["Cooking porridge", "use-guess"], ["Digging holes", "use-guess"]], "A curved blade.", "CAM-MUSTFARM"),
      Q("How long were the spear shafts?", "Over 3 metres", [["Under 30 cm", "number-swap"], ["Exactly 1 cm", "number-swap"]], "Over 3 m.", "CAM-MUSTFARM"),
      Q("Were human deaths found after the fire?", "No", [["Yes, dozens", "number-swap"], ["Yes, hundreds", "number-swap"]], "None found.", "CAM-MUSTFARM", true)
    ] });

  BI.levels.push({
    n: 11, think: "connect", skill: "hillforts-and-tribes",
    lesson: [
      { say: "Competition for land and a need for security led to the earliest hillforts. By the Iron Age they were huge.", svg: bnFortSVG("A hillfort", 1), fact: "Competition for land and a need for security led to the construction of the earliest hillforts.", words: [["rampart", "a bank of earth built for defence"]] },
      { say: "More than 2,000 Iron Age hillforts are known in Britain. They were an important part of the landscape.", svg: tpBars("Hillforts known", [["In Britain", 2000, "#17856b"]], 2400, " or more"), predict: P("About how many Iron Age hillforts are known in Britain?", ["Over 2,000", "About 20", "Exactly 2"], 0, "There are over 2,000."), fact: "There are over 2,000 Iron Age hillforts known in Britain.", words: [["known", "found and recorded"]] },
      { say: "At Maiden Castle's peak there were over 100 roundhouses in rows, along tracks wide enough for carts. Some were workshops for textiles and metal.", svg: bnFortSVG("Roundhouses in rows", 2), predict: P("How many roundhouses stood inside at the peak?", ["Over 100", "About 5", "Exactly 1"], 0, "Over 100 roundhouses."), fact: "At its peak Maiden Castle had over 100 roundhouses, in rows along tracks wide enough for carts.", words: [["workshop", "a place for making things"]] },
      { say: "Defence mattered. The inner rampart was about 2 km long, topped by a palisade that needed hundreds of oak trees. Sling pebbles could fly 100 metres.", svg: tpCards("Defences", [["Rampart", "About 2 km"], ["Palisade", "Hundreds of oaks"], ["Slings", "100 m"]]), fact: "The inner rampart was about 2 km long and topped by a palisade needing hundreds of oak trees.", words: [["palisade", "a fence of strong pointed posts"]] },
      { say: "In the late Iron Age came the first coins and tribal centres. Julius Caesar raided Britain in 55 to 54 BC. Claudius invaded in AD 43.", svg: tpStrip("Years", -200, 100, [["Coins and tribal centres", -120, 43, "#8a4a9e"], ["Caesar's raids", -55, -54, "#c8432f"], ["Claudius invades", 43, 44, "#2f5fd0"]], [["55 BC", -55], ["AD 43", 43]]), predict: P("Who ordered the full invasion in AD 43?", ["Emperor Claudius", "Julius Caesar", "A Viking king"], 0, "Claudius ordered a full-scale invasion in AD 43."), fact: "The late Iron Age saw the first coinage and tribal centres. Emperor Claudius ordered the invasion that began in AD 43.", words: [["tribe", "a group of related people"]] }
    ],
    do: { engine: "predict", cfg: { title: "Hillforts and tribes", beats: [
      { say: "A hillfort is built on a hill.", svg: bnFortSVG("A hill", 0), reveal: bnFortSVG("Ramparts added", 1), predict: P("What protects a hillfort?", ["Ramparts and ditches", "A car park", "A glass roof"], 0, "Ramparts and a palisade protect it.") },
      { say: "Inside, people live in roundhouses.", svg: bnFortSVG("Ramparts", 1), reveal: bnFortSVG("Roundhouses", 2), predict: P("What did people live in?", ["Roundhouses", "Flats", "Tents of glass"], 0, "Over 100 roundhouses.") },
      { say: "Late in the Iron Age, tribes begin to use coins.", svg: tpCards("Late Iron Age", [["?", "New things"]]), reveal: tpCards("Late Iron Age", [["Coins", "First coinage"], ["Tribal centres", "Lexden, Stanwick"]]), predict: P("What appeared in the late Iron Age?", ["The first coins", "Aeroplanes", "Printed books"], 0, "The late Iron Age saw the first coinage.") }
    ] } },
    quiz: [
      Q("How many Iron Age hillforts are known in Britain?", "Over 2,000", [["About 20", "number-swap"], ["Exactly 2", "number-swap"]], "Over 2,000.", "WARWICK-IRON"),
      Q("How many roundhouses did Maiden Castle have at its peak?", "Over 100", [["About 5", "number-swap"], ["Exactly 1", "number-swap"]], "Over 100.", "EH-MAIDEN"),
      Q("How long was the inner rampart?", "About 2 km", [["About 2 m", "number-swap"], ["About 200 km", "number-swap"]], "About 2 km.", "EH-MAIDEN"),
      Q("What was a palisade?", "A fence of strong pointed posts", [["A kind of boat", "word-guess"], ["A cooking pot", "word-guess"]], "Topped the rampart.", "EH-MAIDEN"),
      Q("Who ordered the invasion that began in AD 43?", "Emperor Claudius", [["Julius Caesar", "person-swap"], ["King Arthur", "person-swap"]], "Claudius.", "EH-PREHIST"),
      Q("When did Julius Caesar raid Britain?", "55 to 54 BC", [["AD 55 to 54", "time-direction"], ["5 to 4 BC", "number-swap"]], "55 to 54 BC.", "EH-PREHIST", true)
    ] });

  BI.levels.push({
    n: 12, think: "synthesise", skill: "two-ages-together",
    lesson: [
      { say: "Put the two ages side by side. Bronze Age: 2300 to 800 BC. Iron Age: 800 BC to AD 43.", svg: tpStrip("Years", -2400, 100, [["Bronze Age", -2300, -800, "#c8761f"], ["Iron Age", -800, 43, "#2f5fd0"]], [["2300 BC", -2300], ["800 BC", -800], ["AD 43", 43]]), fact: "The Bronze Age ran 2300 to 800 BC, and the Iron Age 800 BC to AD 43.", words: [["period", "a length of time"]] },
      { say: "In the Bronze Age: bronze tools, round barrows, rich graves, gold at Bush Barrow near Stonehenge, field systems and roundhouse villages.", svg: tpCards("Bronze Age", [["Bronze", "Tools, weapons"], ["Barrows", "Rich graves"], ["Villages", "Roundhouses"]]), predict: P("Where was gold of 1900 to 1700 BC found?", ["Bush Barrow near Stonehenge", "Must Farm", "Maiden Castle"], 0, "Gold objects dating from 1900 to 1700 BC were found in Bush Barrow."), fact: "Gold objects of 1900 to 1700 BC were found in Bush Barrow near Stonehenge.", words: [["barrow", "a burial mound"]] },
      { say: "In the Iron Age: iron tools, hillforts, warrior aristocracy, tribal lands, coins, and the Roman invasion.", svg: tpCards("Iron Age", [["Iron", "Tools, weapons"], ["Hillforts", "Over 2,000"], ["Coins", "Late"]]), fact: "Ritual offerings of military equipment and fine metalwork suggest a warrior aristocracy and tribal territories.", words: [["aristocracy", "a ruling upper class"]] },
      { say: "People of the Iron Age did not write down their own histories. Greeks and Romans called them Celts. What we know comes from what they left behind.", svg: tpChain(["No writing of their own", "Digs and finds", "Roman writers", "Careful ideas"]), predict: P("Did Iron Age Britons write their own histories?", ["No", "Yes, in books", "Yes, in emails"], 0, "Iron Age peoples did not write down their own histories."), fact: "Iron Age peoples did not write down their own histories.", words: [["Celts", "the name the Greeks and Romans gave to Iron Age peoples of western Europe"]] },
      { say: "So Must Farm and Maiden Castle are two windows onto a long time: a stilt village and a great fort.", svg: tpChain(["Bronze tools", "Stilt village", "Iron tools", "Great hillforts", "Rome"]), fact: "Prehistory in Britain stretches until the Roman invasion in AD 43.", words: [["window", "a way to look into something"]] }
    ],
    do: { engine: "sort", cfg: { title: "Bronze Age or Iron Age?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Bronze first, iron later, coins late.",
      bins: [{ id: "bronze", label: "Bronze Age" }, { id: "iron", label: "Iron Age" }],
      items: [{ id: "mf", label: "Must Farm stilt village", icon: "home", bin: "bronze" }, { id: "bush", label: "Gold at Bush Barrow", icon: "beads", bin: "bronze" }, { id: "barrow", label: "Rich round barrow graves", icon: "bone", bin: "bronze" }, { id: "maiden", label: "Maiden Castle hillfort at its peak", icon: "hall", bin: "iron" }, { id: "coin", label: "The first coins", icon: "tablet", bin: "iron" }, { id: "claudius", label: "Roman invasion of AD 43", icon: "waves", bin: "iron" }] } },
    quiz: [
      Q("Which age came first?", "The Bronze Age", [["The Iron Age", "time-direction"], ["They were at the same time", "time-direction"]], "Bronze came first.", "EH-PREHIST"),
      Q("Where was gold of 1900 to 1700 BC found?", "Bush Barrow", [["Must Farm", "place-swap"], ["Maiden Castle", "place-swap"]], "Bush Barrow near Stonehenge.", "EH-PREHIST"),
      Q("Which people did the Greeks and Romans call Celts?", "Iron Age peoples of western Europe", [["Stone Age hunters", "time-direction"], ["Viking sailors", "time-direction"]], "They called them Celts.", "BM-IRON"),
      Q("Did Iron Age people write their own histories?", "No", [["Yes, in books", "false-certainty"], ["Yes, on computers", "false-certainty"]], "They did not.", "BM-IRON"),
      Q("What is a barrow?", "A burial mound", [["A kind of boat", "word-guess"], ["A cooking pot", "word-guess"]], "Round barrows held rich graves.", "EH-PREHIST"),
      Q("When did the Iron Age end in Britain?", "AD 43", [["AD 1043", "number-swap"], ["43 BC", "time-direction"]], "The Roman invasion.", "ASH-IRON", true)
    ] });
})();
