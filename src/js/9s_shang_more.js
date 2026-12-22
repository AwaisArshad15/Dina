// Shang China, levels 6 to 12: the capital at Anyang, Fu Hao, counting a tomb, chariots and war, finding Anyang, names and ancestors, the fall of the Shang.
(function () {
  const SH = TOPICS.filter(function (t) { return t.id === "his-shang"; })[0];
  SH.sources.push(
    { id: "SPICE-CAPITAL", text: "Stanford SPICE, The Shang Dynasty 1600 to 1050 BCE: Cheng Tang is said to have founded the first capital at Shang near Zhengzhou; later kings moved the political capital many times, the last being Yin near Anyang; the ancestral capital, with the sacred temples, never moved; Shang documents on bamboo and silk have decomposed, so oracle bones and bronze inscriptions are the only written history (checked 22 Dec 2026).", url: "https://fsi.stanford.edu/docs/the_shang_dynasty_1600_to_1050_bce" },
    { id: "SI-ANYANG", text: "Smithsonian Freer and Sackler, Key themes, Anyang: in the thirteenth century BCE the Shang kings founded a new capital south of the Huan River at Anyang, occupied about 1250 to 1050 BCE, with palaces and temples in one of the largest cities of the ancient world; King Wu Ding's long reign is linked to the earliest surviving body of Chinese writing; ritual banquet vessels are a hallmark of Anyang elite culture (checked 22 Dec 2026).", url: "https://asia-archive.si.edu/exhibition/key-themes/" },
    { id: "HIST-ANYANG", text: "History.com, 7 Everyday Objects From the Shang Dynasty: Anyang was occupied from about 1250 to 1050 BC; in 1899 the marks on oracle bones were recognised as ancient Chinese writing; in the 1920s and 1930s archaeologists tracing the bones to Anyang found the rammed-earth foundations of a palace complex; five years into the dig they found an underground complex of royal tombs; Shang bronze was cast in high-temperature foundries and was some of the heaviest and best in the ancient world; the elite adopted the horse and chariot, and chariots appear in elite tombs at Anyang (checked 22 Dec 2026).", url: "https://www.history.com/articles/everyday-objects-shang-dynasty" },
    { id: "SMART-FUHAO", text: "Smarthistory, Who was Fu Hao?: Fu Hao lived in the 13th century BCE and was one of three royal consorts of King Wu Ding; before her tomb was found in 1976 her name was known only from oracle bone inscriptions; the royal tombs of the kings at Xibeigang were looted in antiquity but her tomb was intact until excavation (checked 22 Dec 2026).", url: "https://smarthistory.org/?p=59817" },
    { id: "UW-FUHAO", text: "University of Washington, Shang Tomb of Fu Hao: her tomb is the only unlooted tomb of a member of the Shang royal family found so far, dated about 1250 BC; it held 468 bronze objects including 130 weapons, 23 bells and 4 mirrors, and 755 jade objects (checked 22 Dec 2026).", url: "https://depts.washington.edu/chinaciv/archae/2fuhmain.htm" },
    { id: "HENAN-FUHAO", text: "Henan Provincial Government, Tomb of Fu Hao: discovered in 1976 by Zheng Zhenxiang at Yinxu, the ruins of the Shang capital Yin near Anyang; she is identified as a queen and military general who died about 1200 BCE and is likely the Lady Hao named on oracle bones of King Wu Ding (checked 22 Dec 2026).", url: "https://english.henan.gov.cn/2019/10-22/989951.html" },
    { id: "WIKI-SHANG", text: "Wikipedia, Shang dynasty (secondary source, marked for a second reviewer): the dynasty is dated about 1600 to 1046 BC; it is also called the Yin dynasty and Sima Qian used the name Yin; in Japan and Korea the Shang are still called Yin; the Zhou conquered the Shang about 1046 BC (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Shang_dynasty" }
  );

  SH.levels.push({
    n: 6, think: "compare", skill: "the-capital",
    lesson: [
      { say: "The Shang kings did not stay in one place. Later kings moved the political capital many times. The last capital was Yin, near modern Anyang.", svg: tpPlaces("Shang capitals", [["Shang, near Zhengzhou", 200, 120, "r"], ["Yin, near Anyang", 170, 76, "r", "#c8432f"]], { river: "M20 60C120 70 150 110 230 120S340 150 390 140", sea: "M330 44h70v166h-110Z" }),
        predict: P("What happened to the political capital?", ["It moved many times", "It never moved", "It moved once"], 0, "Later kings moved the political capital many times."), fact: "Shang kings moved the political capital many times. The last was Yin, near Anyang.", words: [["capital", "the city where a ruler lives and governs"]] },
      { say: "One place never moved. The ancestral capital kept the sacred temples and the royal tablets. Kings lived and ruled in the political capital, but honoured their ancestors in the ancestral one.", svg: tpCards("Two kinds of capital", [["Political|capital", "Kings lived|and ruled|Moved often"], ["Ancestral|capital", "Sacred temples|Never moved"]]), fact: "The ancestral capital held the sacred temples and never moved.", words: [["ancestor", "a family member from long ago"]] },
      { say: "Anyang was occupied from about 1250 to 1050 BC. The kings built palaces and temples there. It became one of the largest cities of the ancient world.", svg: tpStrip("Anyang in time (BC)", -1600, -1000, [["Shang dynasty", -1600, -1046, "#17856b"], ["Anyang occupied", -1250, -1050, "#c8432f"]], [["1600", -1600], ["1250", -1250], ["1050", -1050]]),
        predict: P("For about how many years was Anyang occupied?", ["About 200 years", "About 20 years", "About 2,000 years"], 0, "1250 minus 1050 is 200 years."), fact: "Anyang was occupied from about 1250 to 1050 BC, about 200 years.", words: [["occupied", "lived in"]] },
      { say: "How do we know about its buildings? In the 1920s and 1930s archaeologists found the rammed-earth foundations of a great palace complex. Only the base was left, because the walls and roofs rotted away.", svg: digSVG("Foundations in the ground"), fact: "Archaeologists found the rammed-earth foundations of a palace complex at Anyang in the 1920s and 1930s.", words: [["foundation", "the solid base a building stands on"]] },
      { say: "So Anyang was a royal city with palaces, temples, workshops and tombs. It was the centre of the Shang world in its last 200 years.", svg: tpChain(["Kings move the capital", "They found Anyang about 1250 BC", "Palaces and temples rise", "A great city for 200 years"]), fact: "Anyang was the Shang centre for about 200 years.", words: [] }
    ],
    do: { engine: "explain", cfg: { title: "The Shang capitals", hint: "Which capital moved and which did not?", cases: [
      { story: "Compare the two kinds of Shang capital.", slots: [
        SL("The place where kings lived and ruled was the...", "political capital", [["ancestral capital", "role-swap"], ["farm", "word-guess"]], "It moved often."),
        SL("The capital with the sacred temples was the...", "ancestral capital", [["political capital", "role-swap"], ["harbour", "word-guess"]], "It never moved."),
        SL("The last political capital was...", "Yin", [["Giza", "place-swap"], ["Ur", "place-swap"]], "Near Anyang."),
        SL("Anyang was occupied about...", "200 years", [["20 years", "number-swap"], ["2,000 years", "number-swap"]], "1250 to 1050 BC.")] },
      { story: "Check what was found at Anyang.", slots: [
        SL("In the 1920s archaeologists found...", "palace foundations", [["a whole palace standing", "false-certainty"], ["a harbour", "place-swap"]], "Only the base was left."),
        SL("The foundations were made of...", "rammed earth", [["glass", "material-guess"], ["gold", "material-guess"]], "Packed down hard."),
        SL("Anyang became one of the largest...", "cities of the ancient world", [["villages", "scale-swap"], ["rivers", "word-guess"]], "A big royal city."),
        SL("The walls and roofs are gone because they...", "rotted away", [["were never built", "false-certainty"], ["were made of stone", "material-guess"]], "Wood and earth do not last.")] }
    ] } },
    quiz: [
      Q("Which Shang capital never moved?", "The ancestral capital", [["The political capital", "role-swap"], ["Yin", "role-swap"]], "The ancestral capital never moved.", "SPICE-CAPITAL"),
      Q("What was the last Shang political capital?", "Yin, near Anyang", [["Ur", "place-swap"], ["Cusco", "place-swap"]], "The last political capital was Yin near Anyang.", "SPICE-CAPITAL"),
      Q("About when was Anyang occupied?", "About 1250 to 1050 BC", [["About 250 to 50 BC", "number-swap"], ["About 2500 to 2300 BC", "number-swap"]], "Anyang was occupied from about 1250 to 1050 BC.", "SI-ANYANG"),
      Q("What did archaeologists find of the Anyang palaces?", "Rammed-earth foundations", [["Complete standing palaces", "false-certainty"], ["Nothing at all", "false-certainty"]], "Only foundations were left.", "HIST-ANYANG"),
      Q("Where were the sacred ancestral temples kept?", "In the ancestral capital", [["On boats", "place-swap"], ["In the desert", "place-swap"]], "The ancestral capital held the temples.", "SPICE-CAPITAL"),
      Q("What are oracle bones made from?", "Cow shoulder blades and turtle shells", [["Gold", "material-guess"], ["Clay", "material-guess"]], "Bones and shells were used for divination.", "HIST-SHANG", true)
    ] });

  SH.levels.push({
    n: 7, think: "trace", skill: "fu-hao",
    lesson: [
      { say: "Who was Fu Hao? She lived in the 13th century BC and was one of the royal consorts of King Wu Ding. Her name appears on oracle bones. Before 1976 that was all we knew.", svg: oracleBoneSVG("writing", "Her name on the bones"),
        predict: P("How was Fu Hao's name known before 1976?", ["From oracle bones", "From a film", "From a diary"], 0, "Her name was known only from oracle bone inscriptions."), fact: "Before 1976 Fu Hao was known only from oracle bone inscriptions.", words: [["consort", "the wife of a king or queen"]] },
      { say: "Oracle bones also call her a military leader. The bones name her as a general of King Wu Ding. A woman led armies in Shang China.", svg: tpPeople("A general of King Wu Ding", "Fu Hao, a leader of soldiers", 4, ["spear", null, null, "shield"]), fact: "Oracle bones mention Fu Hao as a military leader.", words: [["general", "a leader of an army"]] },
      { say: "In 1976 Zheng Zhenxiang's team probed the ground at Yinxu with a long shovel. They brought up red lacquer. It led them to a tomb.", svg: digSVG("A tomb found in 1976"), fact: "Zheng Zhenxiang found the tomb in 1976 at Yinxu near Anyang.", words: [["archaeologist", "a person who studies the past by digging"]] },
      { say: "Most royal tombs at Anyang were robbed long ago. Fu Hao's was not. It is the only unrobbed tomb of a Shang royal family member found so far. That is why it is so important.", svg: tpCards("Looted or not?", [["Royal tombs|at Xibeigang", "Looted long ago"], ["Fu Hao's|tomb", "Left untouched|until 1976"]]),
        predict: P("Why was Fu Hao's tomb so important?", ["It was left unrobbed", "It was the biggest", "It was in Egypt"], 0, "It was the only unlooted tomb of a royal family member found."), fact: "Fu Hao's tomb is the only unlooted royal family tomb of the Shang found so far.", words: [["looted", "robbed of its treasures"]] },
      { say: "The tomb proved the oracle bones right. A name read on a bone matched a name on bronzes in a tomb. Two kinds of evidence agreed.", svg: tpChain(["Her name on oracle bones", "Her name on bronzes in the tomb", "Two kinds of evidence agree", "Fu Hao was a real person"]), fact: "Bronzes in the tomb carry her name, matching the oracle bones.", words: [["evidence", "facts you can use to show something is true"]] }
    ],
    do: { engine: "claim", cfg: { title: "Check the claim about Fu Hao", questions: [
      CL("Jo says: Fu Hao is only a legend, with no evidence.", "Is Jo right?", "No. Her name is on bones and on bronzes", [["Yes. Nothing was ever found", "false-certainty"], ["Yes. She appears in one story only", "false-certainty"]], "Oracle bones and tomb bronzes both name her.", "HENAN-FUHAO"),
      CL("Sara says: Fu Hao's tomb was robbed long ago like the others.", "Is Sara right?", "No. It was found untouched in 1976", [["Yes. It was empty", "false-certainty"], ["Yes. Thieves took everything", "false-certainty"]], "Hers was the one royal family tomb not looted.", "UW-FUHAO"),
      CL("Tom says: Fu Hao was the king of the Shang.", "Is Tom right?", "No. She was a consort and a general of King Wu Ding", [["Yes. She ruled alone", "false-certainty"], ["Yes. She was the first king", "false-certainty"]], "She was one of the king's consorts and a military leader.", "SMART-FUHAO")
    ] } },
    quiz: [
      Q("In which year was Fu Hao's tomb discovered?", "1976", [["1276", "number-swap"], ["1876", "number-swap"]], "The tomb was discovered in 1976.", "HENAN-FUHAO"),
      Q("Which king was Fu Hao connected with?", "King Wu Ding", [["King Tut", "ruler-mix"], ["Pakal", "ruler-mix"]], "She was a consort of King Wu Ding.", "SMART-FUHAO"),
      Q("What made her tomb special?", "It was not looted", [["It was the biggest in China", "false-certainty"], ["It was under the sea", "place-swap"]], "It was the only unlooted royal family tomb found.", "UW-FUHAO"),
      Q("Where was Fu Hao's name known from before 1976?", "Oracle bone inscriptions", [["Newspapers", "evidence-swap"], ["Coins", "evidence-swap"]], "Her name came from oracle bones.", "SMART-FUHAO"),
      Q("What do two kinds of evidence agreeing show?", "The story is better supported", [["The story is certainly false", "false-certainty"], ["Nothing at all", "false-certainty"]], "Bones and bronzes agree about her.", "HENAN-FUHAO"),
      Q("What did the Shang use bronze for?", "Vessels and weapons", [["Paper", "material-guess"], ["Glass", "material-guess"]], "Bronze was cast into vessels and weapons.", "HIST-SHANG", true)
    ] });

  SH.levels.push({
    n: 8, think: "calculate", skill: "counting-the-tomb",
    lesson: [
      { say: "Archaeologists counted what was in the tomb. It held 468 bronze objects and 755 jade objects. Counting turns a treasure into numbers we can use.", svg: tpBars("Fu Hao's tomb", [["Bronze objects", 468, "#a67840"], ["Jade objects", 755, "#4f9a3a"]], 800),
        predict: P("Which was there more of, bronze or jade?", ["Jade", "Bronze", "The same"], 0, "There were 755 jade objects and 468 bronze objects."), fact: "The tomb held 468 bronze objects and 755 jade objects.", words: [["jade", "a hard green stone used for carving"]] },
      { say: "Among the bronzes were 130 weapons. 23 bells. 4 mirrors. Weapons made up a large part of the bronze.", svg: tpBars("Some of the bronzes", [["Weapons", 130, "#c8432f"], ["Bells", 23, "#a67840"], ["Mirrors", 4, "#a67840"]], 140),
        predict: P("How many bronze objects were not weapons, out of 468?", ["338", "130", "598"], 0, "468 minus 130 is 338."), fact: "Of 468 bronze objects, 130 were weapons. That leaves 338 that were not.", words: [["weapon", "an object made to fight with"]] },
      { say: "Add them up. Bronze and jade together are 468 plus 755. That is 1,223 objects. And that is only two kinds of thing in a tomb with other goods too.", svg: tpBars("Bronze plus jade", [["Bronze", 468, "#a67840"], ["Jade", 755, "#4f9a3a"], ["Together", 1223, "#17856b"]], 1300),
        predict: P("What is 468 plus 755?", ["1,223", "1,213", "1,323"], 0, "468 plus 755 is 1,223."), fact: "468 plus 755 makes 1,223 bronze and jade objects.", words: [["total", "all the amounts added together"]] },
      { say: "Many bronzes were weapons. That fits what the oracle bones say about her as a military leader. Numbers and written clues can support each other.", svg: tpChain(["130 weapons in the tomb", "Oracle bones call her a general", "The two clues fit together"]), fact: "The weapons in her tomb fit the oracle bones calling her a military leader.", words: [["fit", "to agree with"]] },
      { say: "Shang bronze was cast in very hot foundries. It was some of the heaviest and highest-quality bronze in the ancient world. Rich tombs show how much bronze the elite could command.", svg: bronzeSVG("Heavy, high-quality bronze"), fact: "Shang bronze was cast in high-temperature foundries and was some of the best in the ancient world.", words: [["foundry", "a workshop where metal is melted and cast"]] }
    ],
    do: { engine: "predict", cfg: { title: "Count the tomb", beats: [
      { say: "A tomb has 130 weapons among 468 bronzes.", svg: tpBars("Weapons", [["Weapons", 130, "#c8432f"], ["Others", 338, "#a67840"]], 400), reveal: tpBars("Weapons", [["Weapons", 130, "#c8432f"], ["Others", 338, "#a67840"]], 400), predict: P("How many are not weapons?", ["338", "130", "598"], 0, "468 minus 130 is 338.") },
      { say: "Bronze objects 468 and jade objects 755.", svg: tpBars("Together", [["Bronze", 468, "#a67840"], ["Jade", 755, "#4f9a3a"]], 800), reveal: tpBars("Together", [["Bronze", 468, "#a67840"], ["Jade", 755, "#4f9a3a"], ["Both", 1223, "#17856b"]], 1300), predict: P("How many objects are there of both?", ["1,223", "1,113", "1,323"], 0, "468 plus 755 is 1,223.") }
    ] } },
    quiz: [
      Q("How many bronze objects were in Fu Hao's tomb?", "468", [["46", "number-swap"], ["4,680", "number-swap"]], "The tomb held 468 bronze objects.", "UW-FUHAO"),
      Q("How many jade objects were there?", "755", [["75", "number-swap"], ["7,550", "number-swap"]], "The tomb held 755 jade objects.", "UW-FUHAO"),
      Q("How many of the bronzes were weapons?", "130", [["13", "number-swap"], ["1,300", "number-swap"]], "130 of the bronzes were weapons.", "UW-FUHAO"),
      Q("How many bronzes were not weapons?", "338", [["598", "calc-slip"], ["130", "calc-slip"]], "468 minus 130 is 338.", "UW-FUHAO"),
      Q("What is bronze plus jade in the tomb?", "1,223", [["1,213", "calc-slip"], ["1,323", "calc-slip"]], "468 plus 755 is 1,223.", "UW-FUHAO"),
      Q("Which river was the birthplace of Chinese civilisation?", "The Yellow River", [["The Nile", "river-swap"], ["The Indus", "river-swap"]], "Chinese civilisation began in the Yellow River valley.", "SPICE-SHANG", true)
    ] });

  SH.levels.push({
    n: 9, think: "sequence", skill: "finding-anyang",
    lesson: [
      { say: "Farmers in Henan kept digging up old bones. They did not know what they were. Many were sold to apothecaries as medicine.", svg: digSVG("Bones in the fields"), fact: "Farmers dug up bone fragments and sold them to apothecaries as medicine.", words: [["apothecary", "a person who sold medicine long ago"]] },
      { say: "In 1899 someone noticed marks on the bones. They were a very old form of Chinese writing. Now the bones mattered.", svg: oracleBoneSVG("writing", "Marks recognised in 1899"),
        predict: P("What did the marks turn out to be?", ["Ancient writing", "Cracks only", "Paint"], 0, "In 1899 the marks were recognised as ancient Chinese writing."), fact: "In 1899 the marks on oracle bones were recognised as ancient Chinese writing.", words: [["recognise", "to know what something is"]] },
      { say: "Where did the bones come from? In the 1920s and 1930s Chinese archaeologists traced them to Anyang. There they dug up palace foundations.", svg: tpPlaces("Tracing the bones to Anyang", [["Henan fields", 120, 140, "r"], ["Anyang", 220, 100, "r", "#c8432f"]], { river: "M20 70C130 80 200 120 390 130" }), fact: "Archaeologists traced the bones to Anyang in the 1920s and 1930s.", words: [["trace", "to follow back to the source"]] },
      { say: "Five years into the dig they found a huge find. An underground complex of royal tombs of the Shang kings. The dynasty was real after all.", svg: digSVG("Royal tombs found"), fact: "Five years into the dig, archaeologists found an underground complex of royal tombs.", words: [["complex", "a group of buildings or rooms joined together"]] },
      { say: "Put it in order. Farmers find bones. The writing is recognised. Archaeologists trace the bones to Anyang. Palaces and royal tombs are found. The Shang move from legend to evidence.", svg: tpChain(["Farmers find the bones", "1899: writing recognised", "1920s: dig at Anyang", "Palaces and royal tombs found"]), predict: P("Which came first?", ["Farmers finding bones", "The dig at Anyang", "Royal tombs found"], 0, "Farmers found the bones first, then the writing was recognised."), fact: "Before the oracle bones were found there was no firm proof that the Shang existed.", words: [["legend", "an old story that may not be true"]] }
    ],
    do: { engine: "sort", cfg: { title: "Before or after the dig?", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Think about when it happened.",
      bins: [{ id: "before", label: "Before the dig" }, { id: "after", label: "After the dig began" }],
      items: [{ id: "farm", label: "Farmers dig up bones", icon: "bone", bin: "before" }, { id: "med", label: "Bones sold as medicine", icon: "bone", bin: "before" }, { id: "read", label: "Writing recognised in 1899", icon: "tablet", bin: "before" }, { id: "found", label: "Palace foundations found", icon: "home", bin: "after" }, { id: "tombs", label: "Royal tombs found", icon: "home", bin: "after" }] } },
    quiz: [
      Q("What did farmers do with the bone fragments they found?", "Sold them as medicine", [["Built houses", "use-guess"], ["Made paper", "use-guess"]], "Many were sold to apothecaries.", "HIST-SHANG"),
      Q("What happened in 1899?", "The marks were recognised as writing", [["Anyang was built", "time-direction"], ["The Shang began", "time-direction"]], "The marks were recognised as ancient Chinese writing.", "HIST-ANYANG"),
      Q("When did archaeologists dig at Anyang?", "In the 1920s and 1930s", [["In the 1820s", "number-swap"], ["In the 1990s", "number-swap"]], "They traced the bones to Anyang in the 1920s and 1930s.", "HIST-ANYANG"),
      Q("What was found five years into the dig?", "Royal tombs", [["A modern road", "false-certainty"], ["A ship", "false-certainty"]], "They found a complex of royal tombs.", "HIST-ANYANG"),
      Q("Why were the royal tombs important?", "They showed the Shang were real", [["They were in Egypt", "place-swap"], ["They were newly built", "time-direction"]], "Evidence turned a legend into history.", "SPICE-SHANG"),
      Q("What are oracle bones used for?", "Asking ancestors questions", [["Cooking", "use-guess"], ["Farming", "use-guess"]], "They were used in divination.", "HIST-SHANG", true)
    ] });

  SH.levels.push({
    n: 10, think: "anticipate", skill: "chariots-and-war",
    lesson: [
      { say: "The Shang elite adopted the horse and the chariot. A chariot was a light cart pulled by horses. It was a new, fast thing in war.", svg: chariotSVG("A chariot"), predict: P("What pulled a chariot?", ["Horses", "Fish", "Wind"], 0, "The Shang elite adopted the horse and chariot."), fact: "The Shang elite adopted the horse and the chariot.", words: [["chariot", "a light two-wheeled cart pulled by horses"]] },
      { say: "Chariots appear in elite tombs at Anyang. They were so important that they were buried with their owners.", svg: tpCards("Chariots and the elite", [["Elite", "Owned chariots"], ["Tombs", "Chariots found|in elite tombs"]]), fact: "Chariots are found in elite tombs at Anyang.", words: [["elite", "the most powerful and rich people"]] },
      { say: "Chariots went with bronze weapons. Spears, axes and blades were cast in bronze. In Fu Hao's tomb alone there were 130 bronze weapons.", svg: tpBars("Bronze weapons in one tomb", [["Fu Hao's weapons", 130, "#c8432f"]], 150), predict: P("Which gave a Shang army an edge?", ["Chariots and bronze weapons", "Only wooden sticks", "Paper boats"], 0, "Chariots with bronze weapons were Shang contributions."), fact: "The Shang used chariots with bronze weapons.", words: [["army", "a large group of soldiers"]] },
      { say: "In the end the Shang lost. About 1046 BC the Zhou conquered them. Even with bronze and chariots, a dynasty can fall.", svg: tpStrip("The Shang end (BC)", -1600, -1000, [["Shang", -1600, -1046, "#17856b"], ["Zhou", -1046, -1000, "#8a4a9e"]], [["1600", -1600], ["1046", -1046]]), predict: P("Who conquered the Shang?", ["The Zhou", "The Maya", "The Romans"], 0, "The Zhou conquered the Shang about 1046 BC."), fact: "The Zhou conquered the Shang about 1046 BC.", words: [["conquer", "to take a place by force"]] },
      { say: "So technology helped but did not decide everything. A strong army needs leaders, supplies and support. A good historian does not give one reason for a big result.", svg: tpChain(["Chariots and bronze weapons", "Helped the Shang", "Still the Zhou won", "Many causes, not just one"]), fact: "Technology helped the Shang, but it did not stop the Zhou conquest.", words: [["cause", "a reason something happens"]] }
    ],
    do: { engine: "predict", cfg: { title: "Predict the war", beats: [
      { say: "A chariot is pulled by horses and carries a warrior with a bronze weapon.", svg: chariotSVG("Chariot and weapon"), reveal: chariotSVG("Fast and strong"), predict: P("Why was a chariot useful?", ["It was fast", "It was slow", "It floated"], 0, "A chariot was a fast, light cart.") },
      { say: "The Shang had chariots and bronze. In 1046 BC the Zhou won.", svg: tpStrip("1046 BC", -1600, -1000, [["Shang", -1600, -1046, "#17856b"], ["Zhou", -1046, -1000, "#8a4a9e"]], [["1046", -1046]]), reveal: tpStrip("1046 BC", -1600, -1000, [["Shang", -1600, -1046, "#17856b"], ["Zhou", -1046, -1000, "#8a4a9e"]], [["1046", -1046]]), predict: P("What does this show?", ["Weapons alone do not decide a war", "Bronze is useless", "Chariots never won"], 0, "Technology helped but did not stop the conquest.") }
    ] } },
    quiz: [
      Q("What pulled a Shang chariot?", "Horses", [["Oxen only", "animal-swap"], ["Camels", "animal-swap"]], "The elite used horse-drawn chariots.", "HIST-ANYANG"),
      Q("Where are chariots found?", "In elite tombs at Anyang", [["In the sea", "place-swap"], ["In Egypt only", "place-swap"]], "Chariots appear in elite tombs at Anyang.", "HIST-ANYANG"),
      Q("What did the Shang cast for war?", "Bronze weapons", [["Plastic weapons", "material-guess"], ["Paper swords", "material-guess"]], "They used bronze weapons.", "SPICE-CAPITAL"),
      Q("Who conquered the Shang?", "The Zhou", [["The Maya", "ruler-mix"], ["The Aztecs", "ruler-mix"]], "The Zhou conquered the Shang about 1046 BC.", "WIKI-SHANG"),
      Q("About when did the Shang end?", "About 1046 BC", [["About 146 BC", "number-swap"], ["About 4600 BC", "number-swap"]], "The Zhou conquered the Shang about 1046 BC.", "WIKI-SHANG"),
      Q("Which metal made most Shang ritual objects?", "Bronze", [["Plastic", "material-guess"], ["Paper", "material-guess"]], "Most early ritual objects were made of bronze.", "UCSD-BRONZE", true)
    ] });

  SH.levels.push({
    n: 11, think: "distinguish", skill: "names-and-ancestors",
    lesson: [
      { say: "The Shang have two names. They are called Shang and also Yin. The later historian Sima Qian used the name Yin. Japan and Korea still call them Yin.", svg: tpCards("One dynasty, two names", [["Shang", "The name in|China and the West"], ["Yin", "Used by Sima Qian|and in Japan|and Korea"]]), predict: P("Which name is also used for the Shang?", ["Yin", "Tang", "Ming"], 0, "The Shang are also called the Yin dynasty."), fact: "The Shang dynasty is also called the Yin dynasty.", words: [["dynasty", "a line of rulers from one family"]] },
      { say: "Names can mislead. Yin was also the last capital's name. So the word can mean the dynasty or the city. A careful reader checks which one is meant.", svg: tpCards("Same word, two meanings", [["Yin", "The dynasty"], ["Yin", "The last capital"]]), fact: "Yin is used for both the dynasty and its last capital.", words: [["meaning", "what a word tells you"]] },
      { say: "Ancestors mattered most. The kings asked their ancestors for help through oracle bones. They thought the ancestors could change the harvest, the weather and war.", svg: oracleBoneSVG("cracks", "Asking the ancestors"), fact: "Shang kings used oracle bones to put questions to their ancestors.", words: [["divination", "trying to learn the future or hidden things"]] },
      { say: "Not all of Shang life is known. Their books on bamboo and silk rotted away. Only the bones and bronze inscriptions are left to read. So we know the kings better than farmers.", svg: tpChain(["Bamboo and silk books", "Rotted away", "Only bone and bronze writing left", "We mostly read about kings"]), predict: P("Why do we know so little about ordinary people?", ["Their writing rotted away", "They never lived", "They moved to Egypt"], 0, "Bamboo and silk documents decomposed."), fact: "Shang writing on bamboo and silk has rotted, so bones and bronze give the only written history.", words: [["decompose", "to rot away"]] },
      { say: "So good historians say what the evidence shows. They do not claim to know the whole Shang story. They say what is known and what is not.", svg: tpChain(["What bones and bronze tell us", "What is missing", "A careful claim names both"]), fact: "Only bone and bronze inscriptions survive as Shang writing.", words: [["claim", "a statement that something is true"]] }
    ],
    do: { engine: "claim", cfg: { title: "Check the claims about the Shang", questions: [
      CL("Kim says: The Shang and the Yin were two different peoples.", "Is Kim right?", "No. Yin is another name for the Shang", [["Yes. They were enemies", "false-certainty"], ["Yes. Yin were from Egypt", "place-swap"]], "The dynasty is called both Shang and Yin.", "WIKI-SHANG"),
      CL("Raj says: We have the whole Shang library of books on bamboo and silk.", "Is Raj right?", "No. Those writings rotted away", [["Yes. They are in museums", "false-certainty"], ["Yes. They are all on bones", "false-certainty"]], "Only oracle bones and bronze inscriptions survive.", "SPICE-CAPITAL"),
      CL("Zoe says: Oracle bones were used to ask ancestors questions.", "Is Zoe right?", "Yes. The kings asked their ancestors", [["No. They were toys", "use-guess"], ["No. They were money", "use-guess"]], "They were used in divination.", "HIST-SHANG")
    ] } },
    quiz: [
      Q("What is the Shang dynasty also called?", "The Yin dynasty", [["The Ming dynasty", "ruler-mix"], ["The Tang dynasty", "ruler-mix"]], "The Shang are also called Yin.", "WIKI-SHANG"),
      Q("Which historian used the name Yin?", "Sima Qian", [["Herodotus", "ruler-mix"], ["Homer", "ruler-mix"]], "Sima Qian used the name Yin.", "WIKI-SHANG"),
      Q("What happened to Shang books on bamboo and silk?", "They decomposed", [["They were sold", "false-certainty"], ["They were found in Egypt", "place-swap"]], "Bamboo and silk documents decomposed.", "SPICE-CAPITAL"),
      Q("What written history survives from the Shang?", "Oracle bones and bronze inscriptions", [["Newspapers", "evidence-swap"], ["Letters on paper", "evidence-swap"]], "Those are the only written history.", "SPICE-CAPITAL"),
      Q("Who did the kings ask for help on oracle bones?", "Their ancestors", [["The Romans", "ruler-mix"], ["The Maya", "ruler-mix"]], "Kings put questions to ancestors.", "ART-ORACLE"),
      Q("In which modern country was Anyang?", "China", [["Iraq", "place-swap"], ["Peru", "place-swap"]], "Anyang is in Henan, China.", "HENAN-FUHAO", true)
    ] });

  SH.levels.push({
    n: 12, think: "imagine", skill: "legacy",
    lesson: [
      { say: "Imagine standing in Anyang about 3,100 years ago. Palaces and temples. Bronze workshops. Kings who ask the ancestors for help.", svg: tpPeople("Anyang, about 1100 BC", "A royal city", 4, [null, "basket", null, null]), fact: "Anyang had palaces and temples and was one of the largest cities of the ancient world.", words: [["city", "a large place where many people live"]] },
      { say: "Bronze mattered most to the elite. Feast vessels were a hallmark of Anyang. Rich people showed their rank with bronze.", svg: bronzeSVG("Feast vessels and rank"), predict: P("What did a fine bronze vessel show?", ["Wealth and rank", "A fish catch", "A school grade"], 0, "Ritual banquet vessels are a hallmark of Anyang elite culture."), fact: "Ritual banquet vessels are a hallmark of Anyang elite culture.", words: [["ritual", "a special ceremony done in a set way"]] },
      { say: "The Shang gave China writing that lasted. Oracle bone signs are the oldest known Chinese writing. Chinese writing has a long history from there.", svg: oracleBoneSVG("writing", "Writing that lasted"), fact: "Oracle bone inscriptions are the oldest known Chinese writing.", words: [["inscription", "writing cut into a hard surface"]] },
      { say: "The Shang also left bronze skills, chariots and a ranked society. Later dynasties built on these. The Zhou, who conquered them, were next.", svg: tpChain(["Writing on bones", "Bronze casting", "Chariots", "Ranks in society", "Later dynasties build on them"]), fact: "The Shang contributed writing, a stratified government, bronze technology and chariots.", words: [["legacy", "something left behind for later people"]] },
      { say: "Look back at the whole stop. A river valley. A ruling family. Oracle bones and bronze. A capital at Anyang. A tomb found in 1976. A civilisation known from evidence we can check.", svg: tpStrip("The Shang story (BC)", -1600, -1000, [["Shang dynasty", -1600, -1046, "#17856b"], ["Anyang", -1250, -1050, "#c8432f"], ["Zhou", -1046, -1000, "#8a4a9e"]], [["1600", -1600], ["1046", -1046]]), predict: P("Which gave the strongest proof that the Shang were real?", ["Oracle bones and tombs", "A story told by farmers", "A modern film"], 0, "Oracle bones and the royal tombs were firm proof."), fact: "The Shang dynasty is the earliest Chinese dynasty with solid archaeological evidence.", words: [["civilisation", "a society with cities, rulers, trade and writing"]] }
    ],
    do: { engine: "sort", cfg: { title: "What the Shang left behind", prompt: "Tap an item. Then tap where it belongs.", afterPick: "Now tap where it belongs.", afterPick0: "Tap an item first.", hint: "Think about writing, bronze and rulers.",
      bins: [{ id: "left", label: "A Shang legacy" }, { id: "not", label: "Not Shang" }],
      items: [{ id: "bones", label: "Oracle bone writing", icon: "bone", bin: "left" }, { id: "bronze", label: "Bronze vessels", icon: "tablet", bin: "left" }, { id: "chariot", label: "Chariots", icon: "wheat", bin: "left" }, { id: "pyramid", label: "Great Pyramid", icon: "block", bin: "not" }, { id: "zig", label: "Ziggurat of Ur", icon: "block", bin: "not" }] } },
    quiz: [
      Q("What kind of writing did the Shang leave?", "Oracle bone inscriptions", [["Cuneiform", "civ-mix"], ["Hieroglyphs", "civ-mix"]], "These are the oldest known Chinese writing.", "SPICE-SHANG"),
      Q("What did a fine bronze feast vessel show?", "The rank of its owner", [["The weather", "use-guess"], ["The time", "use-guess"]], "Banquet vessels marked elite culture.", "SI-ANYANG"),
      Q("What was the Shang government like?", "Stratified, with ranks", [["Everyone was equal", "false-certainty"], ["It had no ruler", "false-certainty"]], "Stratified government was a Shang contribution.", "SPICE-SHANG"),
      Q("Who came after the Shang?", "The Zhou", [["The Maya", "ruler-mix"], ["The Romans", "ruler-mix"]], "The Zhou conquered the Shang.", "WIKI-SHANG"),
      Q("Which proof showed the Shang were real?", "Oracle bones and tombs", [["Stories only", "false-certainty"], ["A museum guess", "false-certainty"]], "Archaeology showed the Shang existed.", "SPICE-SHANG"),
      Q("What is a dynasty?", "A line of rulers from one family", [["A kind of river", "word-guess"], ["A type of bronze", "word-guess"]], "The Shang family ruled as a dynasty.", "SMART-SHANG", true)
    ] });

  SH.status = "complete";
})();
